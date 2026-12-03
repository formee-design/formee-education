import math, sys
def rounded(pts, radii):
    n=len(pts); out=[]
    for i in range(n):
        p0=pts[i-1]; p1=pts[i]; p2=pts[(i+1)%n]; r=radii[i] if isinstance(radii,list) else radii
        v1=(p0[0]-p1[0],p0[1]-p1[1]); v2=(p2[0]-p1[0],p2[1]-p1[1])
        l1=math.hypot(*v1); l2=math.hypot(*v2)
        u1=(v1[0]/l1,v1[1]/l1); u2=(v2[0]/l2,v2[1]/l2)
        ang=math.acos(max(-1,min(1,u1[0]*u2[0]+u1[1]*u2[1])))
        t=r/math.tan(ang/2) if r>0 else 0
        t=min(t,l1/2,l2/2)
        a=(p1[0]+u1[0]*t,p1[1]+u1[1]*t); b=(p1[0]+u2[0]*t,p1[1]+u2[1]*t)
        rr=t*math.tan(ang/2)
        cross=u1[0]*u2[1]-u1[1]*u2[0]
        sweep=0 if cross>0 else 1
        out.append((a,b,rr,sweep))
    d='M %.3f %.3f '%out[0][1]
    for i in range(1,n+1):
        a,b,rr,sw=out[i%n]
        d+='L %.3f %.3f '%a
        if rr>0.01: d+='A %.3f %.3f 0 0 %d %.3f %.3f '%(rr,rr,sw,b[0],b[1])
    return d+'Z'
R90=3.5; RJ=5
blue=[(55,119),(55,105),(82,78),(135,78),(135,105),(100,105),(86,119)]
blue_r=[R90,RJ,RJ,R90,R90,RJ,RJ]
purple=[(55,143),(55,133),(69,119),(86,119),(95,110),(125,110),(125,132),(89,132),(78,143)]
purple_r=[R90,RJ,0,RJ,0,R90,R90,RJ,RJ]
pink=[(55,163.5),(55,152),(64,143),(78,143),(89,132),(106,132),(106,152),(94.5,163.5)]
pink_r=[R90,RJ,0,RJ,RJ,0,RJ,RJ]
f='M152.3 109 H158.1 V104.6 C158.1 96.5 162.6 92.4 171.4 92.4 H177.2 V101 H172.7 C169.7 101 168.4 102.5 168.4 105.9 V109 H176.9 V117.4 H168.4 V147.1 H158.1 V117.4 H152.3 Z'
o='M198.53 107.7 A20.2 20.2 0 1 1 198.529 107.7 Z M198.53 116.8 A10.05 11.1 0 1 0 198.531 116.8 Z'
r='M223.2 109 H233.4 V114.2 C235.9 110.4 239.3 108.4 243.6 108.4 H246.4 V118.2 H243.5 C236.4 118.2 233.5 122.4 233.5 130.2 V147.1 H223.2 Z'
m=('M251 147.1 V109 H261.05 V113.5 C263.9 110 266.9 108.4 271.1 108.15 C276.3 107.8 280.4 110 283.2 114.5 '
   'C287.9 107.9 298.4 106.4 304.9 111.6 C309.4 115.3 309.1 123.2 309.1 132 V147.1 H299 V132 '
   'C299 124 298.4 117 293.1 117 C286 117 285.15 123.6 285.15 130.2 V147.1 H275 V130.2 '
   'C275 121.6 273.9 117 268.8 117 C261.7 117 261.05 124 261.05 132.5 V147.1 Z')
def e(dx):
    X=lambda x:x+dx
    return ('M%.2f 137.3 A19.1 19.85 0 1 1 %.2f 130.75 L%.2f 130.75 C%.2f 136.2 %.2f 139.6 %.2f 139.6 C%.2f 139.6 %.2f 137.8 %.2f 134.85 Z '
            'M%.2f 124.05 H%.2f C%.2f 118.9 %.2f 115.9 %.2f 115.9 C%.2f 115.9 %.2f 118.9 %.2f 124.05 Z')%(
            X(349.6),X(351.5),X(323.65),X(324.9),X(329.2),X(334.2),X(337.8),X(340.3),X(342.0),
            X(323.95),X(341.67),X(340.6),X(337.4),X(332.8),X(328.2),X(325.0),X(323.95))
NAVY='#0D1D3F'
def grad(i,x1,y1,x2,y2,c1,a1,c2,a2):
    return f'<linearGradient id="g{i}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="{c1}" stop-opacity="{a1}"/><stop offset="1" stop-color="{c2}" stop-opacity="{a2}"/></linearGradient>'
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" width="440" height="247" viewBox="0 0 440 247">
<defs>{grad(1,55,119,135,78,'#4A7AE1',1,'#98B3EC',1)}{grad(2,55,143,125,110,'#7887E8',1,'#B5AAEB',1)}{grad(3,55,163.5,106,132,'#EF8EAE',1,'#F5BCCF',1)}</defs>
<rect width="440" height="247" fill="#FFFFFF"/>
<g id="symbol"><path id="layer-middle" d="{rounded(purple,purple_r)}" fill="url(#g2)"/><path id="layer-bottom" d="{rounded(pink,pink_r)}" fill="url(#g3)"/><path id="layer-top" d="{rounded(blue,blue_r)}" fill="url(#g1)"/></g>
<g id="wordmark" fill="{NAVY}" fill-rule="evenodd"><path id="f" d="{f}"/><path id="o" d="{o}"/><path id="r" d="{r}"/><path id="m" d="{m}"/><path id="e1" d="{e(0)}"/><path id="e2" d="{e(41.56)}"/></g>
</svg>'''
open(sys.argv[1],'w').write(svg)
