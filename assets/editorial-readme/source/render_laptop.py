"""Procedural Blender 4.x laptop display. Screen PNG is an illustrative composite using verified app UI."""
import bpy, math
from mathutils import Vector
from pathlib import Path
root=Path(bpy.path.abspath('//'))
# script usage: blender -b -t 4 -P /absolute/path/render_laptop.py -- /path/texture.png /path/output.png
import sys
argv=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
texture=Path(argv[0]).resolve() if argv else Path.cwd()/'assets/projects/screen-texture.png'
output=Path(argv[1]).resolve() if argv else Path.cwd()/'assets/projects/laptop.png'
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
def mat(name,col,metal=0,rough=.35,emission=None):
 m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes.get('Principled BSDF');n.inputs['Base Color'].default_value=(*col,1);n.inputs['Metallic'].default_value=metal;n.inputs['Roughness'].default_value=rough
 if emission:n.inputs['Emission Color'].default_value=(*emission,1);n.inputs['Emission Strength'].default_value=.3
 return m
graphite=mat('Obsidian anodized aluminium',(.57,.59,.63),.74,.29);silver=mat('Brushed titanium',(.72,.74,.76),.75,.30);black=mat('Glass bezel',(.004,.009,.008),.2,.24);key=mat('Graphite keys',(.018,.025,.023),.15,.42);floor=mat('Studio graphite',(.012,.028,.65),.08,.53)
def box(name,loc,dim,material,bevel=.03,rot=(0,0,0),parent=None):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.dimensions=dim;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.rotation_euler=rot;o.data.materials.append(material);m=o.modifiers.new('Soft machined edge','BEVEL');m.width=bevel;m.segments=4;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
 if parent:o.parent=parent
 return o
# laptop base
box('Laptop base',(0,0,.15),(7.5,5.0,.3),graphite,.13);box('Keyboard recess',(0,.46,.31),(6.95,2.4,.023),black,.07);box('Trackpad',(0,-1.29,.31),(2.63,1.28,.024),silver,.075)
for row in range(5):
 for col in range(13):
  box('Key',( -3.03+col*.505,1.38-row*.445,.336),(.43,.365,.055),key,.045)
box('Space bar',(0,-.78,.35),(2.38,.29,.055),black,.035)
# monitor hinges and lid; local lid plane at y=0, z from 0->4.25. tilt toward back.
bpy.ops.object.empty_add(type='PLAIN_AXES',location=(0,2.34,.3));hinge=bpy.context.object;hinge.name='Lid hinge';hinge.rotation_euler=(math.radians(-12),0,0)
box('Display shell',(0,0,2.17),(7.5,.22,4.34),graphite,.13,parent=hinge)
box('Black glass',(0,-.125,2.17),(7.28,.035,4.07),black,.075,parent=hinge)
# Screen plane facing camera (-Y). UV corners set exactly; original artwork is not recoloured.
mesh=bpy.data.meshes.new('Display image mesh');mesh.from_pydata([(-3.49,-.151,.20),(3.49,-.151,.20),(3.49,-.151,4.13),(-3.49,-.151,4.13)],[],[(0,1,2,3)]);mesh.update()
uv=mesh.uv_layers.new(name='UVMap')
for i,co in enumerate([(0,0),(1,0),(1,1),(0,1)]):uv.data[i].uv=co
screen=bpy.data.objects.new('Actual Dynamic Island screen render',mesh);bpy.context.collection.objects.link(screen);screen.parent=hinge
sm=bpy.data.materials.new('Original display texture');sm.use_nodes=True;nodes=sm.node_tree.nodes;nodes.clear();out=nodes.new('ShaderNodeOutputMaterial');e=nodes.new('ShaderNodeEmission');e.inputs['Strength'].default_value=1.0;tex=nodes.new('ShaderNodeTexImage');tex.image=bpy.data.images.load(str(texture));sm.node_tree.links.new(tex.outputs['Color'],e.inputs['Color']);sm.node_tree.links.new(e.outputs[0],out.inputs['Surface']);screen.data.materials.append(sm)
box('Studio floor',(0,0,-.11),(200,200,.2),floor,.0)
def area(name,loc,power,color,size,target):
 bpy.ops.object.light_add(type='AREA',location=loc);l=bpy.context.object;l.name=name;l.data.energy=power;l.data.color=color;l.data.shape='DISK';l.data.size=size;l.rotation_euler=(Vector(target)-l.location).to_track_quat('-Z','Y').to_euler()
area('Soft key',(-5,-5,9),1150,(1,.95,.85),8,(0,0,1.5));area('Violet rim',(5,5,6),1800,(.48,.64,1),7,(0,1,2));area('Warm fill',(6,-4,5),550,(1,.79,.61),5,(0,0,0));area('Blue rim',(-6,4,5),800,(.2,.5,1),4,(0,2,2))
bpy.ops.object.camera_add(location=(-8,-14,7.6));cam=bpy.context.object;cam.rotation_euler=(Vector((0,.45,2.1))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=11.2
scene=bpy.context.scene;scene.camera=cam;scene.render.engine='CYCLES';scene.cycles.samples=72;scene.cycles.use_denoising=False;scene.render.resolution_x=820;scene.render.resolution_y=590;scene.render.resolution_percentage=100;scene.world.color=(.02,.025,.055);scene.view_settings.view_transform='Standard';scene.render.image_settings.file_format='PNG';scene.render.filepath=str(output);bpy.context.view_layer.update()
from bpy_extras.object_utils import world_to_camera_view
import json
corners=[(-3.49,-.151,4.13),(3.49,-.151,4.13),(3.49,-.151,.20),(-3.49,-.151,.20)]
points=[world_to_camera_view(scene,cam,screen.matrix_world@Vector(c)) for c in corners]
Path(str(output)+'.json').write_text(json.dumps([[p.x*scene.render.resolution_x,(1-p.y)*scene.render.resolution_y] for p in points]))
bpy.ops.render.render(write_still=True)
