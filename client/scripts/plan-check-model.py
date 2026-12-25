"""The sample house of /plan-check, modelled and rendered with Blender (pip install bpy==5.3.1, Python 3.13).

The rooms, walls and furniture follow src/components/PlanCheck/PlanDrawing.tsx, in its centimetres,
including its five deliberate mistakes. The camera's image coordinates of those five are printed as PTS
(HouseTour.tsx uses them).

  python plan-check-model.py <wall height, m> <out.png> <width px> <samples> <hero|aisle> <aisle cm, 0 = 75> <progress 0..1>

  house-*.webp   1.35 main.png 1700 40 hero 0 1
  aisle-NNN.webp 1.35 NNN.png 1000 24 aisle NNN        (70 to 130, on #ede6dd)
  rise-NN.webp   28 frames, i/27 = progress T, wall height .03 + 1.32 * clamp((T - .12) / .7) ** 1.4,
                 at 900 px and 12 samples, saved 800 px wide
"""
import bpy,math,sys,random
from mathutils import Vector
random.seed(4)
AISLE=float(sys.argv[6]) if len(sys.argv)>6 else None
H=float(sys.argv[1]);OUT=sys.argv[2];W=int(sys.argv[3]);S=int(sys.argv[4]);CAM=sys.argv[5] if len(sys.argv)>5 else 'hero'
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
def mat(n,c,r=.6,**k):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    c=[((v/12.92) if v<=.04045 else ((v+.055)/1.055)**2.4) for v in [int(c[i:i+2],16)/255 for i in (0,2,4)]]
    b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r
    for a,v in k.items(): b.inputs[a.replace('_',' ')].default_value=v
    return m
def tex(n,c1,c2,mort,scale,bw,rh,r=.5,ms=.004):
    m=mat(n,c1,r);t=m.node_tree;b=t.nodes['Principled BSDF'];br=t.nodes.new('ShaderNodeTexBrick');co=t.nodes.new('ShaderNodeTexCoord')
    def L(c):return (*[(v/12.92) if v<=.04045 else ((v+.055)/1.055)**2.4 for v in [int(c[i:i+2],16)/255 for i in (0,2,4)]],1)
    br.inputs['Color1'].default_value=L(c1);br.inputs['Color2'].default_value=L(c2);br.inputs['Mortar'].default_value=L(mort)
    br.inputs['Scale'].default_value=scale;br.inputs['Brick Width'].default_value=bw;br.inputs['Row Height'].default_value=rh;br.inputs['Mortar Size'].default_value=ms
    t.links.new(co.outputs['Object'],br.inputs['Vector']);t.links.new(br.outputs['Color'],b.inputs['Base Color']);return m
M=dict(wall=mat('wall','f3ede4',.8),cap=mat('cap','1a2d48',.7),oak=tex('oak','d3b592','c8a985','ad8d6a',1,1.6,.16),tile=tex('tile','d9d2c7','d3cbbf','bdb4a7',1,.6,.6),
 stone=mat('stone','e9e2d8',.3),wal=mat('walnut','85664d',.5),white=mat('white','f7f4ef',.5),linen=mat('linen','e6dccd',.95),navy=mat('navy','24395a',.9),rug=mat('rug','efe7da',1),
 glass=mat('glass','dfeaf0',.05,Alpha=.25),frame=mat('frame','2a2a2c',.4),black=mat('black','26262a',.4),slab=mat('slab','e9e1d6',.8),deck=tex('deck','b08a66','a67f5b','7d5c3f',1,2.4,.14),
 grass=mat('grass','e4dccf',1),leaf=mat('leaf','6f7d58',.9),leaf2=mat('leaf2','8b9870',.9),pot=mat('pot','cbb8a2',.8),trunk=mat('trunk','6b5240',.9),sand=mat('sand','b98f63',.8))
def link(o,m):
    o.data.materials.append(M[m]);return o
def box(x,y,w,d,z,h,m,bev=0,seg=3):
    if h<=0: return
    x,y,w,d=[v/100 for v in (x,y,w,d)]
    me=bpy.data.meshes.new('b');o=bpy.data.objects.new('b',me);sc.collection.objects.link(o)
    v=[(sx*w/2,sy*d/2,sz*h/2) for sx in(-1,1) for sy in(-1,1) for sz in(-1,1)]
    me.from_pydata(v,[],[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]);o.location=(x+w/2,-(y+d/2),z+h/2)
    if bev:
        b=o.modifiers.new('b','BEVEL');b.width=min(bev,w/2.1,d/2.1,h/2.1);b.segments=seg
        for p in me.polygons:p.use_smooth=True
    return link(o,m)
def cyl(x,y,r,z,h,m,v=40):
    bpy.ops.mesh.primitive_cylinder_add(radius=r/100,depth=h,vertices=v,location=(x/100,-y/100,z+h/2));o=bpy.context.object
    b=o.modifiers.new('b','BEVEL');b.width=.01;b.segments=2;return link(o,m)
CAP=.02
def seg(x,y,w,d,z,h,cap=True):
    box(x,y,w,d,z,h-(CAP if cap else 0),'wall')
    if cap: box(x,y,w,d,z+h-CAP,CAP,'cap')
def wall(x,y,w,d,holes=()):
    hor=w>=d;a0=x if hor else y;L=w if hor else d;cur=a0
    def pc(a,b,z,h,cap=True):
        if b-a<=0 or h<=0:return
        seg(*((a,y,b-a,d) if hor else (x,a,w,b-a)),z,h,cap)
    for a,b,sill in sorted(holes):
        pc(cur,a,0,H);cur=b
        if sill is None: continue
        s=min(sill,H*.6)
        pc(a,b,0,s,False)
        g=(a,y+d/2-2,b-a,4) if hor else (x+w/2-2,a,4,b-a)
        box(*g,s,H-s,'glass');box(*((a,y+d/2-4,b-a,8) if hor else (x+w/2-4,a,8,b-a)),H-.04,.04,'frame')
        n=max(1,round((b-a)/110))
        for i in range(n+1):
            p=a+(b-a-5)*i/n;box(*((p,y+d/2-4,5,8) if hor else (x+w/2-4,p,8,5)),s,H-s,'frame')
    pc(cur,a0+L,0,H)
wall(-20,-20,1240,20,[(90,270,.95),(520,620,None),(690,770,.95),(930,1080,.7)])
wall(-20,860,1240,20,[(60,560,.05),(755,855,.8),(1030,1140,.8)])
wall(-20,0,20,860,[(520,740,.3)]);wall(1200,0,20,860)
wall(480,0,10,250);wall(640,0,10,370);wall(820,0,10,370)
wall(640,370,560,10,[(700,775,None),(850,930,None)])
wall(640,465,320,25,[(820,900,None)]);wall(640,490,25,345);wall(935,490,25,345);wall(640,835,320,25,[(755,855,.8)])
wall(960,465,240,10,[(1000,1080,None)])
def door(hx,hy,dx,dy):
    box(min(hx,hx+dx),min(hy,hy+dy),max(4,abs(dx)),max(4,abs(dy)),0,H*.97,'wal')
door(520,0,0,98);door(700,370,0,-75);door(850,370,0,-80);door(820,465,0,-80);door(1000,475,0,80)
# ground
box(-20,-20,1240,900,-.12,.115,'slab',.0);box(0,0,1200,860,-.01,.012,'oak');box(650,0,170,370,-.005,.012,'tile')
None;box(-20,880,660,170,-.12,.08,'deck');box(520,-130,100,110,-.11,.03,'stone')
T=float(sys.argv[7]) if len(sys.argv)>7 else 1.0
g=max(0,min(1,(T-.5)/.45));g=g*g*(3-2*g);F=g>.01;_pre=set(sc.collection.all_objects)
if F:
    # kitchen
    box(60,0,380,60,0,.86,'white',.01);box(60,0,380,62,.86,.04,'stone',.005);box(0,0,60,330,0,min(H-.03,2.1),'wal',.01)
    for y in(66,132,198,264): box(60,y,.6,1,0,min(H-.03,2.1),'black')
    box(130,12,90,36,.885,.017,'black',.01);box(330,8,70,46,.895,.008,'black',.003)
    IY=60+(AISLE or 75)
    box(168,IY+3,264,94,0,.86,'wal',.01);box(165,IY,270,100,.86,.05,'stone',.008)
    for x in(205,300,395): cyl(x,IY+130,3,0,.6,'black');cyl(x,IY+130,18,.6,.07,'linen');cyl(x,IY+130,16,0,.02,'black')
    cyl(400,IY+35,9,.91,.16,'pot')
    # living
    box(20,410,330,330,.002,.012,'rug',.005)
    box(30,430,240,92,.08,.3,'linen',.08);box(30,520,92,180,.08,.3,'linen',.08);box(30,430,240,26,.3,.4,'linen',.09);box(30,430,26,270,.3,.4,'linen',.09)
    for x,y,c in((70,452,'navy'),(190,452,'sand'),(54,630,'navy')): 
        o=box(x,y,46 if y<500 else 16,16 if y<500 else 46,.4,.34,c,.07,5)
    cyl(205,615,42,.26,.05,'wal');cyl(205,615,16,0,.27,'wal');cyl(190,605,8,.31,.1,'pot')
    box(400,500,110,220,.7,.045,'wal',.012);box(445,530,20,20,0,.7,'black');box(445,670,20,20,0,.7,'black');cyl(455,610,10,.745,.14,'pot')
    for y in(530,610,690):
        for x,b in((372,350),(538,556)): box(x-21,y-21,42,42,.4,.06,'linen',.025);box(b-3 if b<400 else b-2,y-21,5,42,.44,.36,'linen',.02);[box(x+i,y+j,3,3,0,.4,'black') for i in(-18,15) for j in(-18,15)]
    # bath
    box(655,10,160,75,0,.55,'white',.05,5);box(664,18,142,58,.535,.02,'tile',.02);box(655,130,50,90,.45,.4,'wal',.01);box(655,130,50,90,.85,.03,'stone',.004);cyl(682,175,17,.88,.08,'white');box(772,155,46,38,.1,.32,'white',.1,5)
    # beds
    def bed(x,y,w,d,col,flat=False):
        box(x-4,y-4,w+8,d+8,.05,.22,'wal',.02);box(x,y,w,d,.25,.24,'white',.06,5)
        if not flat:
            box(x-3,y+62,w+6,d-60,.3,.235,col,.07,5)
            for i in(0,1): box(x+8+i*(w/2),y+10,w/2-16,38,.46,.14,'linen',.07,5)
            box(x-14,y-8,w+28,8,0,.95,'linen',.03)
        else:
            box(x+58,y-3,d and w-56,d+6,.3,.235,col,.07,5);box(x+8,y+12,38,d-24,.46,.14,'linen',.07,5)
    bed(985,72,160,196,'linen');box(945,75,34,36,0,.42,'wal',.02);box(1152,75,34,36,0,.42,'wal',.02);box(950,150,240,170,.002,.012,'rug',.005)
    box(832,4,58,236,0,min(H-.03,2.1),'white',.01)
    bed(702,744,196,86,'navy',True);box(667,492,58,178,.68,.05,'wal',.01);box(669,494,54,4,0,.68,'wal');box(669,664,54,4,0,.68,'wal');box(745,560,44,44,.4,.07,'navy',.03);cyl(767,582,3,0,.4,'black')
    def plant(x,y,z,s,tr=0):
        if tr: cyl(x,y,5*s,z,tr,'trunk',12)
        else: cyl(x,y,16*s,z,.34*s,'pot')
        for i in range(26 if tr else 16):
            r=s*(.55 if tr else .22);p=Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,.8))).normalized()*r*random.uniform(.3,1)
            bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3,radius=r*random.uniform(.3,.52),location=(x/100+p.x,-y/100+p.y,z+(tr+r*.7 if tr else .34*s+r*.9)+p.z));o=bpy.context.object
            t=bpy.data.textures.new('n','CLOUDS');t.noise_scale=.09*s;d=o.modifiers.new('d','DISPLACE');d.texture=t;d.strength=.13*s;bpy.ops.object.shade_smooth();link(o,random.choice(['leaf','leaf2']))
    plant(28,372,0,1);plant(600,820,0,1.1);plant(-90,40,-.1,1.05,1.0);plant(1285,640,-.1,1.2,1.1);plant(800,1010,-.1,1.0,.9)
    box(120,930,170,70,.0,.28,'linen',.07);box(120,980,170,22,.2,.34,'linen',.07);cyl(380,960,32,.0,.3,'wal')
if AISLE:
    box(252,60,60,60,.12,.025,'black',.005);box(254,58,56,3,.12,.72,'black')
    box(256,64,52,50,.3,.02,'white',.005)
    inn=AISLE>=90;px=282 if inn else 352;py=120+(AISLE-60)/2 if inn else 60+AISLE/2
    side=inn and AISLE<110
    def ell(x,y,z,a,b,c,m):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,location=(x/100,-y/100,z));o=bpy.context.object;o.scale=(a,b,c);bpy.ops.object.shade_smooth();link(o,m)
    a,b=(.21,.115) if side else (.125,.21)
    ell(px,py,1.18,a,b,.36,'navy');ell(px,py,.62,a*.85,b*.8,.62,'navy');ell(px,py,1.68,.1,.1,.125,'navy')
if F and g<1:
    for o in set(sc.collection.all_objects)-_pre: o.scale.z*=g;o.location.z*=g
pa=max(0,1-T*2.2)
if pa>0:
    M['paper']=mat('paper','ffffff',.9,Alpha=pa);box(0,0,1200,860,.013,.001,'paper');box(-170,-140,1540,1240,-.13,.012,'paper')
    M['paper2']=mat('paper2','ffffff',.9,Alpha=pa);box(-20,880,660,175,-.03,.001,'paper2');box(515,-135,110,115,-.03,.001,'paper2')
# catcher
bpy.ops.mesh.primitive_plane_add(size=80,location=(6,-4.3,-.12));bpy.context.object.is_shadow_catcher=True
sun=bpy.data.objects.new('s',bpy.data.lights.new('s','SUN'));sc.collection.objects.link(sun);sun.data.energy=4.2;sun.data.angle=math.radians(4);sun.data.color=(1,.9,.76);sun.rotation_euler=(math.radians(40),0,math.radians(-52))
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.8,.88,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.75
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(cam);sc.camera=cam;tgt=Vector((6.0,-4.75,.1))
if CAM=='top': cam.data.type='ORTHO';cam.data.ortho_scale=16.4;cam.location=(6,-4.95,30);cam.rotation_euler=(0,0,0);asp=.84
elif CAM=='aisle':
    tgt=Vector((2.75,-1.25,.6));az,el,dist=math.radians(-90+14),math.radians(74),12
    cam.location=tgt+Vector((math.cos(az)*math.cos(el),math.sin(az)*math.cos(el),math.sin(el)))*dist
    cam.rotation_euler=(tgt-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.lens=82;asp=.8;r_t=False
else:
    e=T*T*(3-2*T);az,el,dist=math.radians(-90+28*e),math.radians(89.5-39.5*e),36.5+2*(1-e)
    cam.location=tgt+Vector((math.cos(az)*math.cos(el),math.sin(az)*math.cos(el),math.sin(el)))*dist
    cam.rotation_euler=(tgt-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.lens=72;asp=.86
r=sc.render;r.engine='CYCLES';sc.cycles.samples=S;sc.cycles.use_denoising=True;sc.cycles.max_bounces=6;r.resolution_x=W;r.resolution_y=int(W*asp);r.film_transparent=True
sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.35
r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';r.filepath=OUT;
from bpy_extras.object_utils import world_to_camera_view as wc
bpy.context.view_layer.update()
print('PTS',[tuple(round(v*100,1) for v in (wc(sc,cam,Vector((x/100,-y/100,z))).x,1-wc(sc,cam,Vector((x/100,-y/100,z))).y)) for x,y,z in((300,98,0),(760,424,.0),(1195,200,.9),(800,800,.5),(1080,680,0),(330,640,.3))])
bpy.ops.render.render(write_still=True)
