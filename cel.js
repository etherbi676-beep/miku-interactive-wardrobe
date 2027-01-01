// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// Real-time light rig for the local turntable. Geometry and material maps come
// from the VRM, including live skinning, normals and shape keys.
import * as T from './vendor.js';
import {strandLight} from './strandlight.js';
import {sheetLight} from './sheet_light.js';
const vs=/* glsl */`
#include <common>
in vec3 atelierRest;
in vec3 atelierDye;
uniform float takeDye;
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
out vec3 viewP;
out vec3 viewN;
out vec2 coord;
out vec3 repaint;
out vec3 restPos;
out vec3 formN;
out vec3 fromLight;
uniform mat4 lightVP;
void main(){
 #include <beginnormal_vertex>
 #include <morphnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <defaultnormal_vertex>
 #include <begin_vertex>
 #include <morphtarget_vertex>
 #include <skinning_vertex>
 #include <project_vertex>
 coord=uv;
 repaint=takeDye>.5?atelierDye:vec3(1.);
 #ifdef USE_COLOR
   repaint=color.rgb;
 #endif
 viewP=mvPosition.xyz;
 viewN=normalize(transformedNormal);
 restPos=atelierRest;
 vec3 radial=(atelierRest-vec3(0.,1.429,-.007))/vec3(.107,.108,.10);
 #ifdef USE_SKINNING
 radial=(skinMatrix*vec4(radial,0.)).xyz;
 #endif
 formN=normalize(normalMatrix*radial);
 fromLight=(lightVP*modelMatrix*vec4(transformed,1.)).xyz*.5+.5;
}`;
const fs=/* glsl */`
in vec3 viewP;
in vec3 viewN;
in vec2 coord;
in vec3 repaint;
in vec3 restPos;
in vec3 formN;
in vec3 fromLight;
uniform vec3 tint;
uniform vec3 lightVec;
uniform int style;
uniform int look246;
uniform float softPortrait;
uniform float softLocks;
uniform float swept;
uniform float lanes;
uniform float filaments;
uniform float isPanel;
uniform float sheetStyle;
uniform sampler2D arcInk;
uniform float lustreLevel;
uniform float flowMatch;
uniform float textured;
uniform sampler2D pigment;
uniform sampler2D grainDetail;
uniform sampler2D textileORM;
uniform float reliefDepth;
uniform sampler2D lightDepth;
uniform float distanceToTarget;
uniform float castShadow;
uniform int originalSide;
layout(location=0) out vec4 beauty;
layout(location=1) out vec4 guide;
vec3 sRGB(vec3 x){
 return mix(12.92*x,1.055*pow(max(x,vec3(.0001)),vec3(1./2.4))-.055,step(vec3(.0031308),x));
}
float sq(float x){return x*x;}
float sat(float x){return clamp(x,0.,1.);}
float strip(vec2 p,vec2 center,vec2 rad){
 vec2 a=(p-center)/rad;
 return exp(-dot(a,a));
}
float softShadow(vec3 q,float l){
 bool strand=style==3||style==4;
 vec3 qx=dFdx(q),qy=dFdy(q);
 float det=qx.x*qy.y-qx.y*qy.x;
 vec2 plane=vec2(qx.z*qy.y-qy.z*qx.y,qy.z*qx.x-qx.z*qy.x)
            /((det<0.?-1.:1.)*max(abs(det),1e-14));
 plane*=min(1.,1.485/max(.0001,length(plane)));
 if(castShadow<.1||any(greaterThan(abs(q-.5),vec3(.499)))) return 1.;
 float depth=q.z-max(.00031,.00039+.00093*sat(.648-l));
 if(strand) depth=q.z-(.000255+.000331*sat(.5-l));
 float sum=0.;
 vec2 uv=q.xy;
 vec2 d=vec2(1,0);
 mat2 rot=mat2(-.737,.675,-.675,-.737);
 float delta=max(0.,depth-textureLod(lightDepth,uv,0.).r);
 float radius=.00084+min(.0092,delta*.134);
 for(int i=0;i<16;++i) {
   vec2 tap=uv+sqrt((float(i)+.35)/16.)*radius*d;
   float u=textureLod(lightDepth,tap,0.).r;
   // Compare each shadow sample with the actual plane of the receiving
   // lock, measured at the texel centre. No shadow grid on bright fibres.
   float expDepth=depth;
   if(strand){
     vec2 res=vec2(textureSize(lightDepth,0));
     vec2 center=(floor(tap*res)+.5)/res;
     expDepth+=clamp(dot(center-uv,plane),-.00196,.00196);
   }
   sum+=smoothstep(-.00026,.00021,u-expDepth);
   d=rot*d;
 }
 return sum/16.;
}
void main(){
 vec3 c=tint*repaint;
 if(textured>.5)c*=texture(pigment,coord).rgb;
 c=sRGB(c);
 if((originalSide==0&&!gl_FrontFacing)||(originalSide==1&&gl_FrontFacing))discard;
 vec3 n=normalize(viewN)*(gl_FrontFacing?1.:-1.);
 if(style==3){
   vec3 gr=normalize(formN);
   float agree=smoothstep(-.37,.68,dot(n,gr));
   n=normalize(mix(n,gr,(.144+.154*agree)*smoothstep(1.335,1.433,restPos.y)));
 }
 vec3 v=vec3(0.,0.,1.);
 vec3 L=normalize(lightVec);
 vec3 h=normalize(v+L);
 float lit=dot(n,L);
 float s=softShadow(fromLight,lit);
 float nl=lit*.5+.5;
 float nv=sat(n.z);
 float nh=max(0.,dot(n,h));
 float f=1.-nv;
 float fill=dot(n,normalize(vec3(.8,.55,-.5)));
 float bounce=pow(max(0.,dot(n,normalize(vec3(-.4,-.72,-.2)))),2.);
 float rim=smoothstep(.36,.99,fill)*(.56+.44*f);
 float rim2=pow(f,4.)*(.58+.42*n.y);
 float localFace=0.;
 if(style==2){
   localFace=(1.-smoothstep(.022,.040,abs(restPos.x)))*smoothstep(.040,.062,restPos.z)
      *smoothstep(1.325,1.338,restPos.y)*(1.-smoothstep(1.386,1.406,restPos.y));
   // Keep the contrast at the lash line. Blend out the very long shadow
   // that distant bangs cast on the cheek at oblique viewing angles.
   float cheekLight=(1.-smoothstep(.038,.064,abs(restPos.x)))*smoothstep(.039,.068,restPos.z)
       *smoothstep(1.315,1.336,restPos.y)*(1.-smoothstep(1.373,1.397,restPos.y));
   s=mix(s,1.,.79*softPortrait*cheekLight);
   rim*=1.-.91*localFace*softPortrait;
   rim2*=1.-.95*localFace*softPortrait;
 }
 float ramp=.56*smoothstep(-.15,.06,lit)+.44*smoothstep(-.42,.96,lit);
 float energ=sat((.05+.95*ramp)*(.27+.73*s));
 vec3 shine=vec3(.89,.98,1.);
 vec3 result=c;
 if(style==57){
   float g248=.80*smoothstep(-.75,.936,lit)+.2*s;
   result=c*mix(vec3(.58,.687,.549),vec3(1.043,1.02,1.002),g248);
   result+=vec3(1.,1.,.846)*(.051*pow(nh,21.)+.039*rim+.061*rim2)*(.58+.42*s);
 }else if(style==52){
    // Polished brass with a dark studio band and two soft-box reflections.
    vec3 ref246=reflect(vec3(0.,0.,-1.),n);
    float u246=ref246.y-.09*ref246.x;
    float t246=smoothstep(-.56,.79,lit)*(.39+.61*s);
    vec3 alloy246=c*mix(vec3(.581,.433,.457),vec3(1.061,1.01,.974),t246);
    float sky246=smoothstep(-.18,-.09,u246);
    float strip246=smoothstep(.68,.91,ref246.x)*smoothstep(-.85,.18,ref246.z);
    float rail246=exp(-sq((u246+.43)/.109));
    float pin246=pow(max(0.,dot(ref246,normalize(vec3(-.78,.59,.38)))),38.);
    float lit246=smoothstep(.18,.88,dot(c,vec3(.34,.55,.11)));
    result=alloy246*mix(vec3(.943,.88,.751),vec3(1.04,1.094,1.15),sky246);
    result*=1.-.318*exp(-sq((u246+.168)/.126));
    result+=(.096+.904*lit246)*(.34*strip246+.22*rail246+.86*pin246+.79*pow(nh,57.)+.29*rim2)*vec3(1.,.889,.594)*(.43+.57*s);
 }else if(style==53){
    float key246=.72*smoothstep(-.68,.92,lit)+.28*s;
    result=c*mix(vec3(.648,.554,.616),vec3(1.039,1.025,.997),key246);
    result+=vec3(.993,.954,.913)*(.035*pow(nh,5.)+.28*pow(nh,74.)+.087*rim+.069*rim2)*(.37+.63*s);
 }else if(style==54){
    float rr246=length(coord);
    vec2 light246=coord+vec2(.21,-.13);
    float z246=smoothstep(.7,1.,rr246);
    result=mix(vec3(.503,.141,.039),vec3(.897,.407,.078),.5+.46*coord.x-.18*coord.y);
    result*=.894+.106*s;
    result*=1.-.49*z246;
    result+=vec3(1.,.707,.318)*exp(-sq((rr246-.952)/.017))*.361;
    result+=vec3(.81,.572,.397)*smoothstep(.07,.47,-coord.y)*exp(-sq((length(light246)-.697)/.054))*.591;
    result+=vec3(.484,.391,.31)*pow(nh,45.);
 }else if(style==55||style==56){
    float t246=.76*smoothstep(-.72,.95,lit)+.24*s;
    result=c*mix(vec3(.598,.487,.603),vec3(1.029,1.006,1.016),t246);
    result+=vec3(1.,.904,.783)*(.034*pow(nh,9.)+(style==55?.12:.031)*pow(nh,62.)+.063*rim);
 }else
 if(style==50){
 float tone=.69*smoothstep(-.79,.89,lit)+.31*s;
 float shade=smoothstep(.45,.674,restPos.y);
 result=c*mix(vec3(.88,.715,.731),vec3(1.02,.996,.984),tone)*mix(vec3(1.),vec3(.922,.846,.831),shade);
 result+=vec3(.026,.017,.012)*pow(nh,20.)+.041*rim2;
}else if(style==48&&!gl_FrontFacing){
 float tone=.7*smoothstep(-.84,.91,lit)+.3*s;
 float gradient=smoothstep(.446,.842,restPos.y);
 result=mix(vec3(.216,.121,.125),vec3(.433,.27,.232),tone)*(1.-.38*gradient);
}else if(style==47||style==49){
 float diffuse=.69*smoothstep(-.72,.89,lit)+.31*s;
 c=mix(c,vec3(1.,.916,.865),.11);
 vec3 soft=mix(vec3(.773,.684,.691),vec3(1.035,1.022,1.043),diffuse);
 if(style==49)soft=mix(vec3(.787,.712,.703),vec3(1.041,1.02,1.),.51+.49*diffuse);
 result=c*soft+vec3(.029,.025,.024)*(pow(nh,9.)+.41*rim2);
}else if(style==44 || style==45 || style==46 || style==48){
 if(textured>.5 && textureSize(pigment,0).x>=1024){
   vec3 blurred=sRGB(tint*repaint*textureLod(pigment,coord,1.4).rgb);
   float nearView=1.-smoothstep(.48,1.86,length(fwidth(coord)*vec2(textureSize(pigment,0))));
   c+=nearView*clamp((c-blurred)*.38,vec3(-.048),vec3(.048));
 }
 float keycloth=.73*smoothstep(-.75,.85,lit)+.27*s;
 float weave=sin(restPos.y*3590.+sin(restPos.x*710.))*.0028+sin(restPos.x*3010.+sin(980.*restPos.y))*.00165;
 float lightness=dot(c,vec3(.26,.65,.09));
 float lightFabric=smoothstep(.57,.79,lightness);
 c=mix(c,vec3(1.,.955,.916),.23*lightFabric);
 keycloth=mix(keycloth,.7+.3*keycloth,.35*lightFabric);
 c*=vec3(1.025,1.035,1.075);
 
 if(style==48)weave+=.0043*sin(restPos.x*691.+restPos.z*468.+sin(restPos.y*419.))+.0024*cos(restPos.y*813.+restPos.x*511.);
 result=c*mix(vec3(.62,.51,.54),vec3(1.03,1.006,.997),keycloth);
 float antique=smoothstep(.11,.32,c.r-c.b)*smoothstep(.49,.65,c.g)*(1.-smoothstep(.68,.89,c.g));
 result+=vec3(1.,.86,.51)*antique*(.12*pow(nh,7.)+.25*pow(nh,48.));
 result+=vec3(.043,.034,.03)*(pow(nh,12.)+.68*rim2)+weave;
 if(style==45)result+=vec3(.98,.76,.49)*(.19*pow(nh,7.)+.61*pow(nh,50.)+.122*rim2);
 if(style==46)result+=vec3(.98,.83,.76)*(.035*pow(nh,9.)+.172*pow(nh,62.)+.034*rim2);
}else
  if(style==41 || style==42){
   float hi=smoothstep(1.32,1.54,restPos.y);
   float section=dot(vec3(abs(restPos.x)-.0737,restPos.y-1.51341,restPos.z+.05141),vec3(.8553,.3703,-.362));
   float tail=style==42?1.:smoothstep(.002,.016,section)*(1.-smoothstep(-.011,.014,restPos.z))*smoothstep(1.385,1.467,restPos.y);
   float hairTop=mix(hi,.26+.36*smoothstep(.41,1.56,restPos.y),tail);
   float luma=dot(c,vec3(.23,.665,.105));
   float hairShade=.68*smoothstep(-.695,.836,lit)+.32*smoothstep(-.24,.405,lit);
   vec3 ink=mix(c,vec3(.17,.561,.649)+vec3(.16,.242,.142)*hairTop,.41);
   ink+=vec3(-.053,.034,.046)+vec3(.194,.256,.255)*clamp(luma-.572,-.18,.15);
   result=ink*mix(vec3(.465,.651,.81),vec3(1.064,1.081,1.05),hairShade*(.586+.414*s));
   result+=vec3(.42,.9,.88)*(.044*pow(nh,12.)+.032*rim);
   float phi=atan(restPos.x,restPos.z+.008);
   float sh=1.485+.009*cos(3.9*phi)-.005*(.48+.52*cos(18.*phi));
   float spot=restPos.y-sh;
   float wash=exp(-sq((spot-.012)/.023))*.12 + smoothstep(-.005,.0008,spot)*exp(-sq(spot/.0105))*.30;
   result=mix(result,vec3(.87,.994,.893),wash*(1.-.81*tail)*smoothstep(.08,.72,lit)*(.60+.4*s)*(.61+.39*cos(5.5*phi))*(1.-smoothstep(1.02,2.05,abs(phi))));
   result+=vec3(.127,.197,.201)*rim2;
 }else if(style==43){
   float gleam=smoothstep(.63,.85,c.r)*smoothstep(.21,.51,c.g-c.b);
   result=c*mix(vec3(.64,.58,.71),vec3(1.073,1.083,1.061),.66*smoothstep(-.71,.83,lit)+.34*s);
   result+=vec3(1.,.91,.72)*(.052*pow(nh,9.)+.33*pow(nh,42.)*gleam+.035*rim2);
 }else // Wardrobe B. Work in the same display space as the R233 cel stage.
 if(style==31){
   // Hana shares the tea bob's key, fill ratio and teal tips. The painted
   // parting atlas lights with the head, including the old fox-mask seam.
   float height=smoothstep(1.325,1.54,restPos.y);
   float lum=dot(c,vec3(.23,.665,.105));
   float faceLit=.70*smoothstep(-.695,.836,lit)+.30*smoothstep(-.24,.405,lit);
   vec3 ramp=c+vec3(-.031,.015,.032)+vec3(.024,.019,.018)*(height-.5);
   float bounceHair=.096+.904*faceLit*(.596+.404*s);
   result=ramp*mix(vec3(.475,.644,.812),vec3(1.06,1.08,1.056),bounceHair);
   float fibre=smoothstep(.32,.675,lum);
   result+=vec3(.42,.90,.88)*(.045*pow(nh,12.)+.03*rim)*(.43+.57*fibre);
   float theta=atan(restPos.x,restPos.z+.008);
   float arc=restPos.y-(1.486+.008*cos(3.9*theta)-.005*(.48+.52*cos(18.*theta)));
   float topLight=exp(-sq((arc-.012)/.021))*.118+smoothstep(-.005,.0008,arc)*exp(-sq(arc/.0105))*.164;
   float softRing=topLight*smoothstep(.03,.76,lit)*(.54+.46*s)*(.62+.38*cos(5.5*theta))*(1.-smoothstep(1.08,2.06,abs(theta)));
   result=mix(result,vec3(.78,.995,.905),softRing*fibre);
   result+=vec3(.122,.18,.192)*rim2;


 }else if(style==37){
   // Warm diffuse silk. Printed accents and the lower dye stay faithful
   // to the donor, ivory follows the actual current light.
   float colorRange=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b));
   float plain=(1.-smoothstep(.105,.242,colorRange))*smoothstep(.894,1.011,restPos.y);
   float lit1=.83*smoothstep(-.765,.97,lit)+.17*smoothstep(-.251,.344,lit);
   vec3 ivory=vec3(.965,.918,.899)+.073*clamp(c.g-.91,-.3,.13);
   vec3 baseS=mix(c,ivory,plain*(textured>.5?.932:.36));
   float r=.15+.85*lit1*(.57+.43*s);
   vec3 dim=vec3(.713,.632,.706)+.027*bounce;
   result=baseS*mix(dim,vec3(1.014,1.007,1.02),r)+vec3(.996,.956,.924)*(.013*pow(nh,8.)+.026*rim2)*(.54+.46*s);
   float weave=sin(coord.x*2311.0)*sin(coord.y*2167.0);
   result+=baseS*.004*weave*(1.-smoothstep(.00061,.00178,max(fwidth(coord.x),fwidth(coord.y))));
 }else if(style==32){
   // Pearl lacquer on the animal mask. A small, moving highlight lives on the glaze.
   float light=.69*smoothstep(-.46,.96,lit)+.31*smoothstep(-.175,.216,lit);
   result=c*mix(vec3(.621,.542,.641),vec3(1.054,1.037,1.04),(.16+.84*light)*(.447+.553*s));
   result+=vec3(.996,.956,.829)*(.048*pow(nh,9.)+.168*pow(nh,65.)+.095*rim2)*(.48+.52*s);
 }else if(style==33){
   float light=.78*smoothstep(-.78,.97,lit)+.22*smoothstep(-.2,.38,lit);
   result=c*mix(vec3(.671,.586,.635),vec3(1.055,1.019,1.006),.35+.65*light*(.47+.53*s));
   result+=vec3(.97,.944,.879)*.023*pow(nh,18.);
 }else if(style==34||style==35||style==36){
   bool red=style==34;
   bool navy=style==36;
   vec3 under=red?vec3(.516,.339,.472):navy?vec3(.489,.434,.692):vec3(.715,.604,.672);
   float response=.23+.77*(.63*smoothstep(-.596,.933,lit)+.37*smoothstep(-.17,.24,lit))*(.37+.63*s);
   vec2 clothUV=coord*vec2(374.,398.);
   float threads=(sin(6.283*clothUV.x)+.65*sin(6.283*clothUV.y))*.008;
   threads*=1.-smoothstep(.24,.54,max(fwidth(clothUV).x,fwidth(clothUV).y));
   float diffusion=(.022*pow(nh,15.)+.037*rim2+.008*pow(nh,68.))*(.38+.62*s);
   result=c*mix(under,red?vec3(1.034,1.065,1.015):vec3(1.017,1.004,1.014),response);
   result+=vec3(.97,.923,.881)*diffusion+c*threads;
 }else if(style==1 || style==2){
  // Porcelain skin, warm penumbra. Facially painted features receive a much
  // gentler shadow than the neck, palms and limbs.
  float face=style==2?smoothstep(1.33,1.369,restPos.y):0.;
  float lightFac=mix(energ,sat(.54+.43*ramp)*(.73+.27*s),face);
  vec3 shade=mix(vec3(.955,.801,.824),vec3(.993,.807,.816),face);
  result=c*mix(shade,vec3(1.036,1.024,1.017),lightFac);
  result+=vec3(.022,.003,.004)*(1.-abs(2.*energ-1.));
  // Broad, almost matte skin. Restrained reflective line on only the silhouette.
  result-=vec3(.006,.011,.006)*smoothstep(.57,.97,ramp)*(1.-face);
  result+=vec3(1.,.957,.866)*(pow(nh,25.)*.017+pow(nh,98.)*.008)*s*(1.-face*.81);
  result+=vec3(.096,.148,.16)*rim+vec3(.105,.084,.097)*rim2;
  result+=vec3(.049,.035,.02)*bounce;
  if(style==2){
    // A single penumbra from mouth to throat. Do not let the lower
    // bounce light make a second illuminated rim underneath the mandible.
    float jaw=(1.-smoothstep(1.337,1.371,restPos.y))*smoothstep(1.282,1.307,restPos.y)
                *smoothstep(-.019,.017,restPos.z);
    float pad=smoothstep(.031,.076,restPos.z);
    float turn=smoothstep(-.32,.205,lit);
    float wrapped=(.67*turn+.33*smoothstep(-.31,.97,lit))*(.225+.775*s);
    float facing=clamp(.87*wrapped+.091*pad+.062*s,0.,1.);
    vec3 mandible=c*mix(vec3(.952,.786,.811),vec3(1.035,1.026,1.019),facing);
    mandible+=vec3(.041,.043,.054)*rim*s+vec3(.024,.017,.021)*rim2*s;
    result=mix(result,mandible,.92*jaw);
    float shadeMask=(1.-s)*smoothstep(1.392,1.442,restPos.y);
    result*=mix(vec3(1.),vec3(.974,.825,.786),.72*shadeMask);
    float canopy=smoothstep(1.386,1.417,restPos.y)*(1.-s)*smoothstep(.04,.06,restPos.z);
    result-=vec3(.016,.028,.032)*canopy;
  }
 }else if(style==3 || style==4 || (style==14||style==51)){
  // Broad value groups first. The hand-directed specular lobe spans the
  // silhouette of the whole head rather than restarting on every ribbon.
  vec3 dx=dFdx(viewP),dy=dFdy(viewP);
  vec2 a=dFdx(coord),b=dFdy(coord);
  vec3 tangent=normalize((swept>1.5?dy*a.y-dx*b.y:dy*a.x-dx*b.x)+vec3(.000000001));
  vec3 p=restPos;
  float ts=dot(tangent,h);
  float k=pow(1.-min(1.,ts*ts),16.);
  float gloss=pow(1.-min(1.,ts*ts),55.);
  float root=smoothstep(1.08,1.49,p.y);
  float trans=smoothstep(.05,.83,nv);
  float hairSun=.40*smoothstep(-.23,-.026,lit)+.60*smoothstep(-.46,1.04,lit);
  hairSun=hairSun*mix(.455,1.,s);
  float wav=sin(13.*coord.x+sin(5.*coord.y))+.56*sin(41.*coord.x-2.*coord.y);
  if((style==14||style==51)){
    result=c*mix(vec3(.55,.49,.69),vec3(1.028),energ);
    result+=vec3(.18,.16,.193)*rim+shine*(.021*gloss+.025*pow(nh,9.))*s;
  }else{
    if(sheetStyle>.5){
       ${sheetLight}

// Separate, stable arcs at the outward turns of the hair. The light and
// the angle of view modulate the paint. No brightening of the liner.
// In the gathered section the broad tail shadow used to clip the entire
// value range. Give the shadow side a little local reflected light. The
// painted hue, real occlusion under the elastic and clump form survive.
if(flowMatch>.5 && sheetStyle==3.){
   float temple=smoothstep(.038,.090,abs(p.x));
   float up=smoothstep(1.353,1.42,p.y);
   float rootMask=1.-smoothstep(1.480,1.528,p.y)*temple*.73;
   float leak=(.21+.195*temple)*up*(1.-s)*rootMask;
   vec3 reflected=c*mix(vec3(.731,.812,.88),vec3(.984,.991,.987),key);
   result=mix(result,reflected,leak);
}

if(lustreLevel>.001){
 float roll=smoothstep(1.417,1.510,p.y);
 float lightSide=.18+.82*smoothstep(-.08,.88,dot(halo,h)*.62+nh*.38);
 float exposed=(.18+.82*smoothstep(-.34,.69,lit))*(.44+.56*s)*smoothstep(.03,.60,nv);
 float weight=exposed*(.43+.57*lightSide);
 if(framing || sheetStyle==1. || sheetStyle==3.){
   float sunlit=roll*(.37+.63*weight)*smoothstep(.21,.79,c.g);
   result=mix(result,vec3(.752,.993,.878),(flowMatch>.5 && framing?.274:.382)*lustreLevel*sunlit);
 }
 if(framing && coord.y<.5){
   float adjust=.0042*clamp(dot(halo,h)-.73,-.58,.4)+.002*(n.y-h.y);
   vec2 samplePoint=vec2(coord.x,clamp((p.y-1.400+adjust)/.160,0.,1.));
   vec3 imprint=textureLod(arcInk,samplePoint,clamp(log2(max(1.,fwidth(p.y)*2600.)),0.,4.8)).rgb;
   float keyMix=mix(1.,.852,flowMatch)*lustreLevel*(.19+.81*weight)*smoothstep(.24,.68,c.g)*smoothstep(.03,.43,nv);
   float warm=clamp(.29*imprint.r+.535*imprint.g+.09*imprint.b,0.,.89);
   result=mix(result,vec3(.996,.993,.916),clamp(keyMix*warm,0.,.91));
 }
 if(sheetStyle==4.){
   float edgeWash=smoothstep(1.27,1.55,p.y)*pow(max(0.,1.-ts*ts),15.);
   result=mix(result,vec3(.744,.952,.855),.175*edgeWash*weight*lustreLevel);
 }
}


    }else{
       ${strandLight}

if(softLocks>0.) {
 float azimuth=atan(p.x,p.z+.004);
 float gain=clamp(softLocks,0.,1.);
 float y0=p.y;
 float litMask=smoothstep(.04,.84,s);
 float lambert=dot(fieldN,L);
 float sky=clamp(.87*group+.13*lit,-1.,1.);
 float sun=smoothstep(-.2,.68,sky);
 float stage=.44+.56*litMask;
 float facingBand=smoothstep(-.21,.8,dot(fieldN,h));
 float paintGate=smoothstep(.04,.85,nvHead);
 float washValue=clamp(.67*exposure+.27*capLight+.21*accent+.07*sun,0.,1.);
 // Compress the thin axial streaks into one shared value per broad plane.
 // A little of the old micro-grain remains at portrait distances.
 vec3 slate=vec3(.097,.303,.429);
 vec3 sea=vec3(.161,.606,.673);
 vec3 jade=vec3(.39,.818,.819);
 vec3 gouache=mix(slate,sea,smoothstep(.014,.635,washValue));
 gouache=mix(gouache,jade,smoothstep(.425,1.,washValue));
 gouache+=local*vec3(.255,.236,.23);
 vec3 inkMix=mix(result,gouache,head?.656:.59);
 float upper=smoothstep(1.368,1.518,y0);
 float bright=smoothstep(.03,.61,sky)*stage;
 float occiput=smoothstep(.033,.071,-p.z);
 if(head){
   float around=sin(azimuth);
   float brow=smoothstep(-.014,.067,p.z);
   float cap=smoothstep(1.429,1.531,y0);
   float root=exp(-sq((p.x+.006)/.041)-sq((p.z-.027)/.044))*smoothstep(1.499,1.543,y0);
   inkMix+=vec3(.041,.035,.021)*upper*(.15+.79*bright);
   inkMix-=vec3(.104,.126,.080)*root;
   // A narrow crescent of reflected skin colour at overlapping tapered tips.
   if(isPanel>.5) {
      float lane=floor(u*16.);
      float w=(fract(u*16.)-.5)*2.;
      float phaseL=1.651*lane+.67*sin(lane*2.41);
      float centre=1.-smoothstep(.1,.96,abs(w));
      float shadowTongue=.29+.37*cos(phaseL+.6)+.17*sin(3.94*vv+.83*phaseL);
      float tongue=exp(-sq((w-shadowTongue)/(.115+.21*vv)))*smoothstep(.37,.88,vv);
      float window=(1.-smoothstep(.48,.96,vv))*smoothstep(.02,.26,vv);
      float brushEdge=exp(-sq((w+.66+.076*cos(vv*5.+phaseL))/.061));
      float shadeWidth=.05+.19*smoothstep(.38,.92,vv);
      float shadeRamp=smoothstep(.77-shadeWidth,.85,abs(w));
      inkMix-=vec3(.023,.054,.041)*shadeRamp*(.26+.74*window);
      inkMix+=vec3(.045,.065,.036)*brushEdge*window;
      inkMix-=vec3(.028,.052,.026)*tongue*(1.-.83*bright);
      float tint=smoothstep(.581,.947,vv)*smoothstep(.007,.073,p.z)
             *(.66+.34*centre)*(.8+.2*sin(phaseL+.86))*(.51+.49*paintGate);
      float blond=smoothstep(1.326,1.437,y0)*.46+.54;
      float skip=smoothstep(.21,.81,cos(phaseL+1.33));
      vec3 skinBounce=mix(vec3(.42,.738,.777),vec3(.805,.869,.819),.28+.36*blond+.13*bright);
      inkMix=mix(inkMix,skinBounce,(.51+.2*skip)*tint);
      float sunlock=(1.-smoothstep(.025,.046,abs(p.x)))*smoothstep(.07,.103,p.z)*smoothstep(.18,.61,vv); 
      if(lane>3.5 && lane<4.5)inkMix=mix(inkMix,vec3(.717,.954,.897),sunlock*.229);
      float grass=exp(-sq((w+.23+.33*sin(phaseL+4.31*vv))/.34));
      inkMix+=vec3(.033,.039,.025)*grass*(.36+.64*bright)*(.4+.6*window);
   }
   // One broken high-light rhythm, crossed by the actual curved fringe.
   // Each reflection is a pinched, non-repeating shape with tapered flares.
   float a=azimuth;
   float baseHeight=1.488+.015*abs(around)+.0028*sin(6.*a-.7)+.0015*cos(11.*a+2.2);
   float z0=y0-baseHeight-.0018*sin(15.*a+.87)-.0035*(L.y-.52);
   float theta=20.5*a+.84*sin(5.*a+2.)+.49*sin(12.*a+.71);
   float petal=cos(theta)+.34*cos(theta*1.83+2.1);
   float flick=exp(-sq((petal+.61)/.135))*.0041;
   float high=.00186+.00212*petal+.00108*sin(51.*a+1.2)+flick+.0071*pow(max(0.,cos(34.5*a+.54*sin(11.*a))),14.);
   float low=-.00368-.00132*petal+.0021*cos(38.*a+.41)-.78*flick-.0052*pow(max(0.,cos(37.4*a+.96*sin(12.67*a))),8.);
   float dist=min(high-z0,z0-low);
   float paperAA=clamp(1.15*fwidth(dist),.00047,.00285);
   float shape=smoothstep(-paperAA,paperAA,dist);
   float scatter=smoothstep(-.65,.69,.68*sin(10.51*a+1.14)+.53*cos(29.7*a+.51)+.38*petal);
   float bristle=smoothstep(.06,.91,.58+.49*cos(theta*1.25+2.2)+.15*lineA);
   float beam=(.044*exp(-sq(z0/.013))+.396*shape*(.103+.897*scatter)*(.45+.55*bristle));
   beam*=1.-.17*smoothstep(.26,.89,abs(a));
   float visibility=(.15+.85*facingBand)*(.19+.81*litMask)*(.36+.64*bright)*(.22+.78*paintGate);
   inkMix=mix(inkMix,vec3(.894,.997,.893),beam*visibility*(1.-occiput));
   if(swept>2.5) {
     // The existing occipital chart already follows the comb. Suppress
     // tiny grooves, articulate only a few locks as they join the part.
     float d=run;
     float y=x;
     float fld=y*7.72+.05*cos(12.2*y+.71)+.037*cos(19.2*y-1.73)+.13*d+(.125+.042*cos(y*22.))*tanh((u-.5)*12.);
     float turn=.5+.5*cos(6.2831853*(fld-.1));
     float crease=smoothstep(.875,.988,turn);
     float swell=smoothstep(.1,.86,1.-turn);
     float split=(1.-smoothstep(.002,.022+crease*.029,d))*(.47+.53*swell);
     float gate=smoothstep(.015,.11,vv)*(1.-smoothstep(.755,.955,vv));
     float wane=(1.-smoothstep(.41,.99,d));
     float strand=smoothstep(.14,.58,vv);
     float litGroup=exp(-sq((d-(.229+.035*cos(35.*y)+.052*turn))/.111))*
            smoothstep(.013,.33,swell)*(1.-smoothstep(.57,.97,sin(52.*y+1.33*d)));
     inkMix-=gate*wane*vec3(.068,.115,.083)*(crease*.57+split*.609);
     inkMix+=gate*wane*vec3(.047,.058,.038)*swell*strand;
     inkMix=mix(inkMix,vec3(.85,.981,.881),gate*strand*litGroup*visibility*.219);
   }
 }else{
   // A broad illuminated bend emerges from the tie and quiets through
   // the long sweep. A cooler inner return distinguishes the underside.
   float v0=vv;
   float outside=.5+.5*cos(x*6.2831853-.67*sin(v0*7.14+.3));
   float bend=.54+.46*cos(12.07*v0+.843*sin(6.283*x+.9));
   float underside=(.27+.73*(1.-sun))*(.57+.43*outside);
   float shadeFoot=smoothstep(.45,.958,v0);
   vec3 bottom=mix(vec3(.123,.352,.557),vec3(.272,.66,.786),sun*stage);
   inkMix=mix(inkMix,bottom,shadeFoot*(.4+.24*underside));
   inkMix+=vec3(.057,.031,.017)*sun*bend*(1.-shadeFoot);
   float seam=smoothstep(.78,.96,.58*cos(18.84956*x+v0*4.)+.42*sin(12.56637*x-4.4*v0+.64));
   inkMix-=seam*vec3(.051,.101,.073)*(.26+.74*underside);
   float nearTie=exp(-sq((v0-.113-.012*cos(12.56637*x+.3))/.023));
   float root=exp(-sq((v0-.073)/.022));
   inkMix-=vec3(.067,.097,.053)*root;
   inkMix=mix(inkMix,vec3(.773,.971,.868),nearTie*facingBand*stage*.198);
 }
 result=mix(result,inkMix,gain);
}

    }
  }
 }else if(style>=25&&style<=30){
   // Along-grain and across-grain reflections follow the deformed fabric.
   // Normal and packed occlusion/roughness channels also travel with the UVs.
   vec3 px=dFdx(viewP),py=dFdy(viewP);
   vec2 uvx=dFdx(coord),uvy=dFdy(coord);
   vec3 dp=px*uvy.y-py*uvx.y;
   float orient=uvx.x*uvy.y-uvx.y*uvy.x<0.?-1.:1.;
   dp-=n*dot(n,dp);
   vec3 fabricT=dot(dp,dp)>1.e-20?normalize(dp)*orient:normalize(cross(n,abs(n.y)<.85?vec3(0,1,0):vec3(1,0,0)));
   vec3 fabricB=normalize(cross(n,fabricT))*orient;
   vec2 nm=texture(grainDetail,coord).xy*2.-1.;
   vec2 weave=texture(textileORM,coord).rg;
   float depth=reliefDepth*(style==28?.58:1.);
   vec3 clothN=normalize(n+(nm.x*fabricT+nm.y*fabricB)*depth);
   float key=dot(clothN,L);
   float planes=.45*smoothstep(-.22,.28,key)+.55*smoothstep(-.64,.98,key);
   float glow=.67*planes+.33*smoothstep(-.16,.97,key);
   float value=.118+.882*glow*(.33+.67*s);
   bool red=style==27||style==30;
   bool satin=style==26||style==29;
   vec3 shadow=red?vec3(.527,.268,.364):satin?vec3(.621,.523,.617):vec3(.579,.516,.629);
   vec3 highlight=red?vec3(1.058,1.04,1.01):vec3(.995,.991,.997);
   result=c*mix(shadow,highlight,value)*mix(.40+.60*weave.r,1.,.14*s);
   float hardness=clamp(1.-weave.g,.05,.86);
   float longitudinal=dot(fabricB,h),across=dot(fabricT,h);
   float face=clamp(dot(clothN,h),0.,1.);
   float lobe=exp(-(sq(longitudinal)*(11.+21.*hardness)+sq(across)*(1.87+4.*hardness)))*pow(face,4.);
   float edgeSheen=pow(1.-sat(dot(clothN,v)),2.74)*(.35+.65*glow);
   float fibres=(.022+.142*hardness)*lobe+.008+.018*pow(face,26.);
   float amount=style==28?.29:style==30?.65:red?.89:satin?.80:.48;
   vec3 pearl=red?vec3(1.,.497,.404):vec3(1.,.945,.907);
   result+=pearl*amount*(fibres*(.18+.82*s)+.114*edgeSheen);
   result+=vec3(.062,.048,.073)*rim2*(red?.63:.77);
   if(red){
      // Slight shift to wine in the protected pleats and under the obi.
      float crease=(1.-weave.r);
      result*=1.-vec3(.39,.66,.27)*crease;
      result+=vec3(.018,.003,.015)*bounce;
   }
// Vermilion silk. A soft directional lobe follows the folded weft, with
// restrained transmission at the edge and no hard highlight along the ridges.
if(style==27){
  float drop=clamp(coord.y,0.,1.);
  float depth=smoothstep(.44,.795,c.r);
  float broad=.78*smoothstep(-.73,.885,key)+.22*planes;
  float trans=.34+.66*s;
  float brightness=.13+.87*broad*trans;
  vec3 dye=mix(vec3(.734,.142,.195),c,.63);
  dye*=mix(vec3(.909,.887,.93),vec3(1.01,1.02,.998),smoothstep(.016,.27,drop));
  dye+=smoothstep(.56,.988,drop)*vec3(.034,.018,.014);
  vec3 softRed=dye*mix(vec3(.607,.419,.49),vec3(1.025,1.023,1.006),brightness);
  float inner=smoothstep(.47,.963,weave.r);
  softRed*=mix(vec3(.845,.758,.801),vec3(1.),inner)*mix(.924,1.013,depth);
  float primary=exp(-sq(longitudinal)*16.-sq(across)*3.14)*pow(face,2.59);
  float brush=.71+.29*(.5+.5*cos(100.53*coord.x+.67*sin(drop*4.2)));
  float spec=.096*primary*brush+.046*edgeSheen+.031*pow(face,14.);
  softRed+=vec3(1.,.593,.534)*spec*(.17+.83*s)*(.54+.46*inner);
  float slow=.0051*cos(3.141593*drop*3.7-1.3*cos(201.06*coord.x));
  vec2 thread=coord*vec2(522.,441.);
  vec2 aa=1.-smoothstep(vec2(.22),vec2(.51),fwidth(thread));
  float grains=dot(aa,cos(6.28318*thread+vec2(.62,1.2)))*.0056;
  float edge=smoothstep(.968,.991,drop);
  softRed+=vec3(1.,.76,.72)*(slow+grains+(.044*rim2+.014*edge)*(.28+.72*brightness));
  result=mix(result,softRed,.925);
}

 }else if(style==24){
   // Red light reflected by the facing keeps the inner wall readable in
   // shadow. Visibility decreases with actual distance behind the turned lip.
   float nearRim=smoothstep(.50,.995,coord.y);
   float inward=pow(sat(n.z),.59);
   float arc=.26+.51*smoothstep(-.58,.94,lit)+.23*inward;
   float shine=nearRim*(.026*pow(nh,22.)+.049*rim2);
   result=c*mix(vec3(.655,.54,.71),vec3(1.025,.939,1.03),(.27+.73*arc)*(.63+.37*s));
   result+=vec3(.077,.012,.019)*nearRim*(.65+.35*bounce)+vec3(.93,.57,.52)*shine;
 }else if(style==20||style==21||style==22||style==23){
   float planes=smoothstep(-.2,.32,lit)*.52+.48*smoothstep(-.65,.95,lit);
   float response=.61*planes+.39*smoothstep(-.22,1.,lit);
   float exposure=.136+.864*response*(.29+.71*s);
   vec3 shadow=style==20?vec3(.604,.532,.633):vec3(.48,.293,.464);
   result=c*mix(shadow,style==20?vec3(1.007,.998,.996):vec3(1.10,1.018,1.056),exposure);
   float sheen=.044*pow(nh,18.)+.018*pow(nh,63.);
   result+=vec3(1.,.925,.905)*((.009+sheen)*(style==20?.67:.83)*s);
   result+=vec3(.068,.059,.075)*rim2;
   if(style==22){
      result=c*mix(vec3(.61,.39,.24),vec3(1.12,1.07,.95),.35+.65*planes*s);
      result+=vec3(1.,.95,.73)*(.72*pow(nh,71.)+.49*pow(max(0.,dot(n,normalize(vec3(.65,.05,.9)))),38.)+.16*rim2);
   }
   if(style==23)result=mix(result,c,.42);
 }else if(style==15||style==16){
  float up=smoothstep(.53,.88,coord.y);
  if(style==15){
    // The upper lid casts into the iris. A small moving kicker glides
    // inside a painted cornea, so turns do not look like flat decals.
    float lid=1.-smoothstep(.155,.419,coord.y+.42*sq(coord.x-.5));
    float spot=strip(coord,vec2(.674,.301)+.09*n.xy,vec2(.064,.039));
    float pool=strip(coord,vec2(.53,.771)+.034*n.xy,vec2(.277,.079));
    result=c*mix(vec3(1.013),vec3(.55,.56,.71),lid);
    result+=vec3(.008,.021,.016)*pool+vec3(.085,.104,.15)*spot;
  }else result=c*mix(vec3(1.,.994,.99),vec3(.895,.849,.96),up)*(.977+.023*s);
 }else if(style==5 || style==6){
  // Eye layers, lips, printed marks and brows.
  result*=style==5?mix(vec3(.91,.89,.95),vec3(1.025),s):vec3(.996);
 }else{
  bool satin=style==10||style==12;
  bool steel=style==9;
  bool white=style==7;
  bool matte=style==8;
  float shineLevel=matte?.152:(steel?1.12:(satin?(style==10?.607:.689):.39));
  vec3 low=white?vec3(.543,.56,.723):(satin?vec3(.487,.465,.62):vec3(.455,.47,.68));
  if(style==11 || style==13)low=vec3(.283,.52,.661);
  // A shaped fill, a warm key and an independent occluder term. The
  // sharp break lies inside the penumbra, with a softer reflected side.
  float keyRamp=smoothstep(.036,.15,lit);
  float deep=smoothstep(-.31,-.15,lit);
  float band=mix(.17*deep+.53*keyRamp+.30*smoothstep(-.37,.875,lit),ramp,white?.424:.38);
  float visibility=mix(s,smoothstep(.32,.64,s),.57);
  float clight=sat((.072+.928*band)*(.231+.769*visibility));
  if(white)low=vec3(.53,.545,.708);
  result=c*mix(low,vec3(1.04,1.028,1.035),clight);
  if(white)result*=vec3(.982,.984,.994)+.03*vec3(1.03,.918,.79)*smoothstep(.53,.79,lit)*s;
  result+=vec3(.035,.025,.032)*deep*(1.-keyRamp)*smoothstep(.16,.8,nv);
  // Wide key, travelling narrow catchlight and cool opposite kicker.
  vec2 halfP=vec2(-.326,.36);
  float key=strip(n.xy,halfP,vec2(.261,.465));
  float spec=strip(n.xy,vec2(-.326,.312),vec2(.12,.32))*.22;
  spec+=strip(n.xy,vec2(.653,.11),vec2(.11,.53))*.207;
  spec+=strip(n.xy,vec2(-.15,.724),vec2(.52,.065))*.418;
  spec+=strip(n.xy,vec2(-.598,.09),vec2(.032,.751))*.17;
  float satinSpec=(pow(nh,68.)*.152+pow(nh,14.)*.083+.29*spec+.086*key)*s;
  if(white){
    satinSpec=.054+.101*pow(nh,7.)+.047*pow(nh,34.);
    float warp=dot(n,normalize(vec3(.91,-.256,.297)));
    float crossBand=smoothstep(.361,.39,warp)*(1.-smoothstep(.395,.45,warp));
    satinSpec+=.036*crossBand*smoothstep(.0,.511,lit);
    satinSpec*=.39+.61*s;
    result=mix(result,c*vec3(.69,.722,.836),.074*(1.-nv));
  }
  if(style==10)satinSpec=.23*pow(nh,52.)*s+.14*spec+.06*key+.08*pow(nh,9.);
  if(style==12||style==10){
    float peak=smoothstep(.963,.985,nh);
    float bounceLobe=strip(n.xy,vec2(.64,.28),vec2(.075,.37));
    float feather=strip(n.xy,vec2(-.574,.206),vec2(.021,.382));
    float fabric=style==12?1.:.684;
    satinSpec+=fabric*(.065*spec+.032*key+.056*peak*s+.031*feather);
    result+=vec3(.068,.081,.11)*bounceLobe*fabric;
    result+=vec3(.066,.082,.112)*smoothstep(.64,.953,fill)*fabric;
  }
  if(steel)satinSpec+=.23*pow(nh,154.)+.129*spec;
  if(style==18){
    // Matte stretch knit. A broad reflected band turns with the shin.
    float edge=strip(n.xy,vec2(.626,.101),vec2(.141,.523));
    float core=strip(n.xy,vec2(-.257,.247),vec2(.211,.385));
    float sink=1.-smoothstep(.465,.576,restPos.y);
    float hock=smoothstep(.231,.381,restPos.y)*(1.-smoothstep(.396,.456,restPos.y));
    result=c*mix(vec3(.566,.543,.693),vec3(1.095,1.063,1.051),clight);
    result+=vec3(.037,.041,.061)*edge*(.58+.42*clight);
    result+=vec3(.054,.047,.069)*core*(.52+.48*clight);
    result+=vec3(.039,.036,.051)*(edge+core)*hock;
    satinSpec=(.055*pow(nh,24.)+.092*spec+.067*key)*(.39+.61*s);
    shineLevel=.52+.085*sink;
  }
  if(style==19){
    float leatherSpec=pow(nh,79.)*.33+.16*pow(nh,15.)+.21*spec;
    satinSpec=(.66*leatherSpec+.071*key+.046*smoothstep(.959,.993,nh))*(.44+.56*s);
    shineLevel=.806;
    result+=vec3(.036,.052,.087)*strip(n.xy,vec2(.667,.158),vec2(.051,.56));
  }
  if(style==17) {
    result=c*mix(vec3(.69,.53,.41),vec3(1.04,.989,.96),.69+.31*energ);
    satinSpec=.31*pow(nh,55.)+.24*spec+.12*key;
  }
  if(style==11){
   satinSpec=(.173*pow(nh,26.)+.155*spec)*s;
   float sheen=strip(n.xy,vec2(-.132,.37),vec2(.167,.371));
   result+=vec3(.047,.075,.064)*sheen*s;
  }
  result+=vec3(.95,.96,1.)*shineLevel*satinSpec;
  result+=vec3(.19,.245,.37)*(rim+rim2*.67)*(matte?.61:1.);
  result+=vec3(.097,.073,.111)*(.85*bounce+.45*(1.-s)*nl);
  if(style==13)result=mix(result,c,.78);
 }
 // Use the fractional part of the material ID as a local ink wash mask.
 // The bridge needs a softer broken line when it occludes the distant eye.

// @246-surface
 // A shared skinned mesh, shadow map and material palette. This pass stays in
 // painted (display) space, just like the author colours above.
 if(look246!=0){
   bool skin246=style==1||style==2;
   bool face246=style==2;
   bool eyes246=style==5||style==6||style==15||style==16;
   bool fibre246=style==3||style==4||style==31||style==41||style==42||style==51;
   bool jewel246=style==13||style==22||style==45||style==10;
   float y246=dot(result,vec3(.246,.65,.104));
   float p246=clamp(y246,0.,1.);
   float w246=dot(n,normalize(vec3(-L.x*.96,.53,-.57)));
   vec3 col246=result;
   if(look246==1){
     // Crisp two-step lighting, small breaks in the lustre band, soft on faces.
     float edge246=clamp(fwidth(lit)*.78,.016,.14);
     float border246=fibre246?.16:skin246?.035:.135;
     float sun246=smoothstep(border246-edge246,border246+edge246,lit);
     float cast246=smoothstep(.39,.63,s);
     float shade246=mix(sun246*cast246,sun246,.17);
     float light246=smoothstep(.715-edge246,.715+edge246,lit)*smoothstep(.36,.83,s);
     float rim246=smoothstep(.32,.49,w246)*(1.-smoothstep(.20,.42,nv));
     float m246=clamp(.1+.508*lit+.33*s,.0,1.);
     vec3 shadow246=fibre246?vec3(.59,.708,.862):vec3(.696,.671,.839);
     if(skin246)shadow246=vec3(.98,.713,.727);
     vec3 paint246=mix(shadow246,vec3(1.057,1.047,1.015),shade246);
     paint246+=light246*vec3(.067,.062,.056)*(1.-.49*smoothstep(.66,.95,p246));
     vec3 panel246=result*paint246/(mix(vec3(.841,.817,.89),vec3(1.104,1.085,1.047),m246));
     vec3 rgb246=vec3(y246)+(panel246-vec3(y246))*(skin246?1.014:1.118);
     // Strong light without turning pale textiles solid white.
     rgb246=mix(rgb246,vec3(1.022),smoothstep(.75,1.2,p246)*light246*.067);
     float keep246=face246?.38:skin246?.71:.95;
     col246=mix(result,rgb246,keep246);
     col246+=vec3(1.,.76,.495)*rim246*(skin246?.039:fibre246?.191:.113)*(.55+.45*p246);
     if(fibre246){
       float band246=abs(restPos.y-1.466+.038*clamp(length(restPos.xz)/.132,0.,1.)
        -.011*clamp(n.y,-1.,1.)+.0021*sin(restPos.x*126.));
       float fan246=1.-smoothstep(.0026,.0052+min(fwidth(band246)*1.1,.006),band246);
       float flash246=smoothstep(.79,.88,nh)*smoothstep(.52,.77,s);
       float sheen246=fan246*smoothstep(.21,.77,nv)*smoothstep(.31,.72,lit)*smoothstep(.22,.64,p246);
       col246=mix(col246,vec3(.885,1.,.993),clamp(.209*sheen246+.064*flash246+.083*light246*smoothstep(.64,.82,p246),0.,.4));
     }else if(jewel246){
       col246+=vec3(1.,.942,.834)*smoothstep(.943,.966,nh)*.185*s;
     }
     if(eyes246)col246=result*vec3(.999,1.016,1.026);
   }else{
     // Broad forward scattering from a warm strip light opposite the key.
     // Cool skylight remains in folds. No screen gradient across a moving face.
     float wrap246=smoothstep(-1.,1.,lit*.82+.075);
     float shade246=.57*wrap246+.43*s;
     float rim246=pow(max(0.,1.-nv),1.83);
     float pass246=smoothstep(-.16,.88,w246);
     float velvet246=(.133+rim246*1.12)*pass246;
     float gleam246=pow(nh,fibre246?12.:jewel246?39.:6.3)*(.26+.74*s);
     float por246=face246?.63:skin246?.81:1.;
     float key246=clamp(.51*wrap246+.34*s+.15*gleam246,0.,1.);
     vec3 tab246=mix(vec3(.758,.828,1.031),vec3(1.045,.983,.971),key246);
     vec3 bloom246=vec3(1.,.736,.526);
     vec3 sky246=vec3(.504,.709,1.);
     vec3 fog246=vec3(.063,.073,.147)*(.89-.55*key246);
     col246=result*tab246+fog246*(1.-p246)*(.59+.41*por246);
     col246=mix(col246,vec3(dot(col246,vec3(.26,.65,.09))),.042);
     if(skin246){
       float scatter246=smoothstep(.18,.85,.75-.44*lit+.26*(1.-nv))*(1.-.73*localFace);
       col246=mix(result,col246,.59)+vec3(.079,.032,.024)*scatter246;
       col246+=vec3(.033,.021,.014)*gleam246;
     }else if(fibre246){
       float arc246=abs(n.y-.19+.025*sin(restPos.x*91.));
       float roll246=exp(-arc246*arc246*19.)*smoothstep(-.32,.97,lit);
       col246+=vec3(.091,.11,.135)*roll246*(.31+.69*s)+gleam246*vec3(.063,.068,.091);
     }else if(!eyes246){
       col246+=mix(vec3(.03,.032,.039),vec3(.29,.236,.159),jewel246?1.:0.)*gleam246;
     }
     vec3 back246=bloom246*(fibre246?.618:jewel246?.49:skin246?.203:.372)*velvet246;
     back246+=sky246*rim246*(1.-.76*pass246)*(skin246?.036:.138);
     col246+=back246*(1.-.51*p246)*por246;
     if(eyes246)col246=result*vec3(.981,.986,1.022)+vec3(.014,.012,.026)*(1.-p246);
   }
   result=col246;
 }

// @246-end
 float wash=0.;
 if(style==2){
   wash=(1.-smoothstep(.005,.014,abs(restPos.x)))*smoothstep(.065,.08,restPos.z)
     *smoothstep(1.361,1.373,restPos.y)*(1.-smoothstep(1.391,1.407,restPos.y));
 }
 if(softPortrait>0.)wash=max(wash,localFace);
 beauty=vec4(clamp(result,.0,1.42),float(style)+.375*wash);
 guide=vec4(n,-viewP.z-distanceToTarget);
}`;
function kind(name){
 if(name.startsWith('Craft246.'))return ({Metal:52,China:53,Tea:54,Lacquer:55,Ribbon:56,Green:57})[name.slice(9)];
   if(name==='Miko.CafeBell'||name==='Miko.CafeWool')return 48;
   if(name==='Miko.CafeEdging')return 49;
   if(name==='Miko.CafeHoseSkin')return 50;
   if(name==='Miko.CafeChiffon')return 47;
   if(name.startsWith('Miko.Cafe'))return /MetalGold|Clasp|Antique|Honey/.test(name)?45:/Patent|Coffee|ShoeEdge/.test(name)?46:44;
   if(name==='Ume.Crown')return 41;if(name==='Ume.Tail')return 42;if(name==='Ume.Knot')return 43;
   if(['Miko.IvoryInari','Miko.IvoryTwill','Miko.IvoryStitch'].includes(name))return 37;
   if(['Miko.IvoryAqua','Miko.IvoryHairFill'].includes(name))return 31;
   if(name==='Miko.IvoryMesh')return 32;
   if(name==='Miko.IvoryUchiwa')return 33;
   if(['Miko.Crimson','Miko.Skirt','Miko.RearRed','Miko.TriScarlet','Miko.TriMusubi','Miko.TriHakama'].includes(name))return 34;
   if(['Miko.IvoryFabric','Miko.IvoryInari','Miko.IvoryTwill'].includes(name))return 35;
   if(name==='Miko.Indigo')return 36;
 if(name.startsWith('Hair.Long'))return 4;
 if(name==='Miko.Lining')return 24;
 if(name==='Miko.Kosode'||name==='Miko.KosodeSode')return 25;
 if(name==='Miko.Musubi')return 26;
 if(name==='Miko.Akahimo'||name==='Miko.Shu')return 30;
 if(name==='Miko.Hibakama')return 27;
 if(name==='Miko.Hada')return 28;
 if(name==='Miko.ObiKinu')return 29;
 if(name==='Miko.Skin')return 1;
  if(name.startsWith('Miko.'))return /Brass|Light|Stamen/.test(name)?22:/Kosode|Ivory|Rice|Petal|Tabi|Fold|Pale|Juban/.test(name)?20:/Cork|Straw|Reed/.test(name)?23:21;
 if(name==='Foundation.Limb')return 1;
 if(name.startsWith('Foundation.'))return 8;
 if(name.startsWith('Stage.'))return 8;
 if(name==='Concert.Gold')return 13;
 if(name.startsWith('Concert.'))return 8;
 if(name==='Badge')return 17;
 if(/^Audio\.(Inlay|Rose|Lamp|Pogo)/.test(name))return 13;
 if(/^Audio\.(Cushion|Mesh)/.test(name))return 8;
 if(name.startsWith('Audio.'))return 10;
 if(name==='Face'||name==='Skin.Lid')return 2;
 if(/^(Arm\.|Leg$|Palm$)/.test(name))return 1;
 if(name==='Hair'||name==='Nape')return 3;
 if(name.startsWith('Practice.')&& !/Brass|Welt|Light|Hem/.test(name))return 8;
 if(name==='Shirt'||name.startsWith('Shirt.'))return 7;
 if(name==='Skirt'||name==='Sole')return 8;
 if(name==='Boot.Knit')return 18;
 if(name==='Boot.Vamp')return 19;
 if(/^Boot\.(Inset|Tread|Rubber|Edge)/.test(name))return 8;
 if(/^Boot\.(Frost|Diode)/.test(name))return 13;
 if(name==='Boot')return 10;
 if(name==='Sleeve'||name==='Sleeve.Top')return 12;
 if(/^Switch\./.test(name))return /Light|Pearl|Chrome/.test(name)?13:(/Gasket|Inset/.test(name)?8:10);
 if(/^Tie|Welt/.test(name))return 11;
 if(/^Pin\./.test(name))return name==='Pin.Notch'?13:10;
 if(name==='Panel.OLED')return 12;
 if(/^Panel|^Print/.test(name))return 13;
 if(name==='Skin.Face')return 2;
 if(['Skin.Atlas','Skin.Porcelain','Skin.Rose'].includes(name))return 1;
 if(['Hair.Glaze','Hair.Ebb','Hair.Cascade','Hair.Falls','Hair.Stream','Hair.Pearl','Hair.Dusk'].includes(name))return 4;
 if(name.startsWith('Hair.'))return 3;
 if(name==='Fur.Teal242'||name==='Fur.Petal242')return 51;
 if(name.startsWith('Fur.'))return 14;
 if(name==='Iris.Lagoon')return 15;
 if(name==='Eye.White')return 16;
 if(/^Eye\.|^Iris\.|^Lip\./.test(name))return 5;
 if(/^Ink\.|Skin.Nose|Skin.Rose/.test(name))return 6;
 if(['Cloth.Collar','Cloth.Pearl'].includes(name))return 7;
 if(['Cloth.Pleats','Cloth.Base','Cloth.Seam','Cord.Midnight'].includes(name))return 8;
 if(/^Boot\./.test(name))return 10;
 if(name==='Cloth.Sleeve')return 12;
 if(['Cloth.Tie','Cloth.Edge','Cloth.Inner','Nails'].includes(name))return 11;
 if(['Tech.HotPink','Tech.Led','Tech.Gold'].includes(name))return 13;
 return 9
}
const screenVert=/* glsl */`
out vec2 tc;
void main(){tc=uv;gl_Position=vec4(position,1.);}
`;
const screenFrag=/* glsl */`
uniform sampler2D beauty;
uniform sampler2D guide;
uniform vec2 size;
uniform float unitScale;
uniform float ink;
uniform float softPortrait;
uniform float aoLevel;
uniform int look246;
uniform vec3 key246;
uniform float exposure;
uniform vec4 hair245;
// Rebuild a painted ramp from the shaded fibre luminance. Source data stay intact.
vec3 ink245(vec3 source,vec3 dye,float centre){
 float v=clamp(dot(source,vec3(.237,.655,.108)),0.,1.3);
 float low=clamp(v/centre,0.,1.);
 float peak=clamp((v-centre)/(1.04-centre),0.,1.);
 float light=dot(dye,vec3(.26,.62,.12));
 float sat=max(dye.r,max(dye.g,dye.b))-min(dye.r,min(dye.g,dye.b));
 float ebony=1.-smoothstep(.018,.32,light);
 vec3 darkColour=dye*mix(vec3(.33,.265,.385),vec3(.39,.398,.45),smoothstep(.4,.95,light))+.013*vec3(.66,.73,1.1);
 vec3 mid=dye*(1.-.19*smoothstep(.59,1.0,light)) + ebony*vec3(.098,.103,.123);
 vec3 hi=mix(vec3(1.035,1.022,1.),dye,sat*.14);
 vec3 base=mix(darkColour,mid,low*mix(.65,1.,low));
 float t=pow(peak,1.22);
 vec3 sheen=mix(mid,hi,t*(1.-.39*ebony));
 // Reintroduce fibre relief without any of the original cyan in very light and very dark tints.
 float glint=max(source.r-max(.075,.66*v),.0);
 vec3 col=mix(base,sheen,step(centre,v));
 col+=vec3(.032,.033,.04)*ebony*(v+.02);
 return max(vec3(.0),mix(col,hi,.24*glint));
}

uniform vec3 baseTop;
uniform vec3 baseBot;
uniform vec3 bottom;
uniform vec3 groundX;
uniform vec3 groundY;
uniform vec3 floorCenter;
uniform vec3 soleContacts[4];
uniform vec3 floorDir;
uniform float alphaMode;
uniform float look;
in vec2 tc;
out vec4 color;
float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float hash(vec2 p){return fract(52.982*fract(.06711*p.x+.005837*p.y));}
// Projected ellipses use the pose of the heel and toe bones. The contact
// remains continuous at horizontal viewing angles and softens as a shoe lifts.
float footprint(vec3 ray,vec3 pos,float width,float softness){
 vec3 local=ray-vec3(pos.x,0.,pos.z);
 float x=dot(local,normalize(groundX));
 float y=dot(local,normalize(groundY));
 float above=max(0.,pos.y);
 float radius=width+above*.43;
 float height=length(vec2(radius*abs(floorDir.y),softness+above*.097));
 return exp(-sq(x/radius)-sq(y/height))/(1.+above*19.);
}
vec3 backdrop(vec2 q){
 vec3 c=mix(baseBot,baseTop,smoothstep(.03,.98,q.y));
 vec2 v=(q-.5)*vec2(1.,.84);
 c=mix(c,vec3(1.,.987,.989),sat(.81-1.84*dot(v,v))*.72*look);
 c+=.038*exp(-sq((q.x+.3*q.y-.61)/.46))*look;
 vec3 ray=bottom+groundX*(q.x-.5)+groundY*(q.y-.5);
 float foot=0.;
 for(int i=0;i<2;i++){
   vec3 heel=soleContacts[i*2],toe=soleContacts[i*2+1];
   foot+=.109*footprint(ray,heel,.055,.007)+.123*footprint(ray,toe,.067,.007);
   foot+=.072*footprint(ray,mix(heel,toe,.51),.106,.014);
 }
 float broad=footprint(ray,floorCenter,.286,.028);
 float room=footprint(ray,floorCenter,.48,.053);
 float floorShade=min(.314,.081*broad+.046*room+foot)*(.11+.89*smoothstep(-.065,.011,floorDir.y));
 c-=floorShade*vec3(1.,.84,.56);
 return c;
}
mat2 spin=mat2(-.73737,.67549,-.67549,-.73737);
void main(){
 vec2 stepUV=1./size;
 vec4 sample0=texture(beauty,tc);
 vec3 c=sample0.rgb;
 int id=int(sample0.a+.5);
 float dither=(hash(gl_FragCoord.xy)-.5)*.003;
 if(id==0){
  vec3 back=backdrop(tc);
  color=vec4(back+dither,1.-alphaMode);
  return;
 }
 bool skin=id==1||id==2;
 bool hair=id==3||id==4;
 bool face=id==2;
 bool eye=id==5||id==6||id==15||id==16;
 vec4 g=texture(guide,tc);
 vec3 N=normalize(g.rgb);
 float z=g.a;
 float radius=min(145.,max(6.,(face?.019:.045)*unitScale));
 float ao=0.;
 float hard=0.;
 float contour=0.,edge=0.;
 vec2 ray=vec2(1,0);
 float rot=hash(floor(gl_FragCoord.xy))*2.34;
 ray=vec2(cos(rot),sin(rot));
 for(int i=0;i<24;i++){
  float fr=(float(i)+.5)/24.;
  vec2 vecPx=ray*(1.25+radius*fr*fr);
  vec2 uv=tc+vecPx*stepUV;
  vec4 d=textureLod(guide,uv,0.);
  ray=spin*ray;
  float dr=z-d.a;
  vec3 dist=vec3(vecPx/unitScale,dr);
  float len=length(dist);
  float occl=max(0.,dot(N,dist)/max(.00001,len)-.077);
  occl*=1.-smoothstep(.004,.078,len);
  if(face)occl*=smoothstep(.004,.013,len);
  if(hair)occl*=smoothstep(.00083,.00269,len);
  ao+=occl*step(.66,dot(d.rgb,d.rgb));
 }
 ao/=24.;
 float stroke=clamp(unitScale*.00084,1.12,2.735)*ink;
 stroke*=look246==1?(eye?.99:1.24):look246==2?.81:1.;
 ray=vec2(1.,0.);
 mat2 r8=mat2(.707107,.707107,-.707107,.707107);
 for(int j=0;j<8;j++){
  vec2 v=ray*(stepUV*stroke);
  vec4 cand=textureLod(guide,tc+v,0.);
  float gap=cand.a-z;
  float b=1.-step(.12,dot(cand.xyz,cand.xyz));
  float sep=smoothstep(.004,.014,gap);
  float bend=smoothstep(.23,.88,1.-dot(cand.rgb,N));
  float scale=1.-smoothstep(.002,.018,abs(gap));
  if(softPortrait>0. && face && sample0.a>2.0 && (sep>0.||bend>0.)){
    int nearID=int(textureLod(beauty,tc+v,0.).a+.5);
    if(nearID==16||nearID==15||nearID==5||nearID==6){
      sep*=1.-.78*clamp((sample0.a-2.)/.375,0.,1.)*softPortrait;
    }
    if(nearID==2){
      float local=clamp((sample0.a-2.)/.375,0.,1.);
      float keep=1.-.962*local*softPortrait;
      sep*=keep; bend*=keep;
    }
  }
  edge+=max(b,sep);
  hard+=bend*scale;
  contour+=b;
  ray=r8*ray;
 }
 float aoK=(eye?.13:(face?.63:(skin?.91:(hair?1.75:1.83))))*aoLevel;
 vec3 occ=skin?vec3(.39,.84,1.):vec3(.93,.824,.71);
 if(hair)occ=vec3(1.,.82,.715);
 // Bias the occlusion toward the true garment junctions. Keep the
 // halftone and edge independently adjustable for the stage renderer.
 if(look246==1)aoK*=.56;
 if(look246==2)aoK*=.84;
 c*=exp(-ao*occ*aoK);
 if(!eye&&!skin)c*=1.-vec3(.061,.069,.047)*smoothstep(.103,.215,ao);
 if(!hair)c+=vec3(.022,.028,.034)*smoothstep(.81,1.02,c.b);
 float line=clamp(edge*.213+hard*(hair?.084:(skin?.015:.055)),0.,.88);
 // Leave silhouettes against the background crisp, even at ninety degrees.
 if(face && softPortrait<=0.)line*=1.-.793*clamp((sample0.a-2.)/.375,0.,1.)*(1.-clamp(contour,0.,1.));
 vec3 inkcol=skin?vec3(.468,.166,.186):(hair?vec3(.029,.225,.323):vec3(.118,.116,.21));
 if(look246==1&&!eye){line=clamp(line*1.46,0.,.986);inkcol=skin?vec3(.45,.128,.185):vec3(.088,.073,.164);}
 if(look246==2&&!eye){line*=skin?.55:.38;inkcol=mix(inkcol,c*vec3(.68,.65,.9),.6);}
 if(eye)inkcol=c*vec3(.51,.42,.6);
 c=mix(c,min(c*.58,inkcol),line*(eye?.43:.91));
 if(hair){
   vec2 ofs=vec2(1.,.41)*stepUV*min(12.,max(2.,.0039*unitScale));
   vec4 r=textureLod(guide,tc+ofs,0.);
   vec4 l=textureLod(guide,tc-ofs*.663,0.);
   float nearR=max(1.-step(.3,length(r.rgb)),smoothstep(.05,.136,r.a-z));
   float nearL=max(1.-step(.3,length(l.rgb)),smoothstep(.062,.141,l.a-z));
   c=mix(c,vec3(.73,1.,1.),(.057*nearR+.025*nearL)*(1.-line));
 }
 if(hair245.w>.5&&(id==3||id==4||id==31||id==41||id==42))c=ink245(c,hair245.rgb,id==31?.588:id==41||id==42?.641:.613);
 if(hair245.w>.5&&id==51)c=ink245(c,hair245.rgb,.584);
// @246-post
 // Directional edge and halation are evaluated on the animated silhouette.
 // The light never leaks through to the alpha channel on a transparent export.
 if(look246==1){
   if(!eye){
     float press246=clamp(.094*contour+.056*edge,0.,.63);
     vec3 pen246=skin?vec3(.492,.179,.197):vec3(.076,.069,.185);
     c=mix(c,min(c*.47,pen246),press246*(face?.575:.89));
   }
 }else if(look246==2){
   vec2 dir246=normalize(vec2(-key246.x,.486));
   vec2 offset246=stepUV*clamp(unitScale*.0072,3.,16.);
   vec3 shine246=vec3(0.);
   float amount246=0.;
   float back246=0.;
   vec2 ray246=dir246;
   for(int j=0;j<8;j++){
      vec2 sample246=tc+offset246*ray246;
      vec4 glow246=textureLod(beauty,sample246,0.);
      float visible246=step(.51,glow246.a);
      float intensity246=smoothstep(.67,1.09,dot(glow246.rgb,vec3(.299,.595,.106)));
      shine246+=intensity246*visible246*mix(vec3(.98,.899,.814),glow246.rgb,.26);
      if(j<2||j==7){
        float brk246=1.-visible246;
        if(visible246>.5)brk246=smoothstep(.029,.104,textureLod(guide,sample246,0.).a-z);
        back246+=brk246*(j==0?.54:.23);
      }
      amount246+=visible246;
      ray246=r8*ray246;
   }
   vec3 dusk246=vec3(1.,.702,.464)*back246*(skin?.079:.253);
   float value246=clamp(dot(c,vec3(.27,.64,.09)),0.,1.);
   c+=(1.-value246*.74)*(dusk246+shine246/max(5.,amount246)*.104)*(eye?.19:face?.61:1.);
   // Gentle shoulder roll-off on rim speculars.
   vec3 excess246=max(c-.868,vec3(0.));
   c=min(c,vec3(.868))+.142*(1.-exp(-excess246/.142));
 }

// @246-end
 c*=exposure;
 c=clamp(c,0.,1.);
 color=vec4(c+dither,1.);
}`;
const resolveFrag=/* glsl */`
in vec2 tc;
uniform sampler2D frame;
uniform vec2 size;
uniform vec2 outputSize;
out vec4 finalColor;
void main(){
 vec2 ratio=size/outputSize;
 vec2 loc=tc*size-.5;
 vec4 sum=vec4(0.);
 float weight=0.;
 vec2 begin=floor(loc)-1.;
 for(int j=0;j<4;j++){
  for(int i=0;i<4;i++){
   vec2 p=begin+vec2(i,j);
   vec2 d=(loc-p)/ratio;
   float f=exp(-3.65*dot(d,d));
   vec4 s=texelFetch(frame,clamp(ivec2(p),ivec2(0),ivec2(size)-1),0);
   sum+=vec4(s.rgb*s.a,s.a)*f;
   weight+=f;
  }
 }
 sum/=weight;
 finalColor=vec4(sum.xyz/max(.00003,sum.a),sum.a);
}`;
const U=x=>({value:x});
// Vertex groups are defined on the six fitted heads separately. Cache the
// affected tips only. The original rest geometry and hat targets stay intact.
const wisps239=new WeakMap();
function buildFans239(o,g,rest){
 const pos=g.attributes.position,norm=g.attributes.normal;
 const G=new T.BufferGeometry();
 for(const [k,v]of Object.entries(g.attributes))G.setAttribute(k,v);
 G.setIndex(g.index);G.groups=g.groups;G.drawRange=g.drawRange;
 G.boundingBox=g.boundingBox;G.boundingSphere=g.boundingSphere;
 const p=pos.clone(),n=norm.clone();p.setUsage(T.DynamicDrawUsage);n.setUsage(T.DynamicDrawUsage);
 G.setAttribute('position',p);G.setAttribute('normal',n);
 const a=rest.attributes.position;
 const mask=[],offsets=[],ss=(a,b,t)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
 let peak=0,root=0;
 for(let i=0;i<a.count;i++){
   const x=a.getX(i),ax=Math.abs(x),y=a.getY(i),z=a.getZ(i);
   if(y>1.512||y<1.325||ax>.109||z<.017)continue;
   const side=ss(.034,.092,ax);
   const front=ss(.044,.082,z+ax*.275)*ss(.108,.078,ax);
   const fall=ss(1.512-side*.018,1.384-side*.028,y);
   const v=front*fall;
   if(v<.001)continue;
   const phase=.5+.5*Math.sin(x*75.+side*.89);
   const len=v*(.92+.072*phase)*(1.-.175*side);
   const lock=ss(1.487,1.415,y);
   const rotation=ss(1.514,1.448,y);
   const slope=-6*rotation*(1.-rotation)/.121;
   offsets.push(3*i);
   mask.push(len,side*.59+.35*phase,Math.max(-.78,Math.min(.78,-x/.118)),lock,slope*front);
   peak=Math.max(peak,len);root+=Number(y>1.512);
 }
 const d={g:G,src:g,p,n,mask:new Float32Array(mask),offsets:new Int32Array(offsets),peak,root,v:-1,nv:-1,b:-1,version:-1};
 wisps239.set(o,d);
 const off=()=>{rest.removeEventListener('dispose',off);G.dispose();wisps239.delete(o)};
 rest.addEventListener('dispose',off);
 return d
}
function bendFringe239(o,g,source){
 const m=o.userData.wisp239;
 let d=wisps239.get(o),rest=source.attributes.position;
 if(!d||d.src!==g||d.b!==rest.version){
   if(d&&d.src===g){
      // Headset and beret corrections move the roots of some short cuts.
      // Tip weights stay constant through that transition.
      d.version=-1;
   }else d=buildFans239(o,g,source);
   d.b=rest.version
 }
 const {p,n,mask,offsets}=d,from=g.attributes.position,n0=g.attributes.normal;
 const old=d.v!==from.version||d.nv!==n0.version;
 if(!old&&m.advance===d.version&&d.packet===m)return d.g;
 d.packet=m;d.version=m.advance;
 const X=m.x*.0049,Y=m.y*.00465,Z=m.z*.00178;
 const still=Math.abs(X)+Math.abs(Y)+Math.abs(Z)<.000001;
 const out=p.array,no=n.array,pos=from.array,norm=n0.array;
 if(old||still&&!d.still){
   out.set(pos);no.set(norm);d.v=from.version;d.nv=n0.version;
   p.needsUpdate=true;n.needsUpdate=true
 }
 let hi=0;
 if(!still){
   for(let k=0,j=0;k<offsets.length;k++,j+=5){
      const i=offsets[k],d1=mask[j],w=mask[j+1],bias=mask[j+2];
      const weight=m.restrained?.74+.26*mask[j+3]:1;
      const local=(X+(Y-X)*w)*weight;
      const dx=local*d1,dz=(local*bias+Math.abs(local)*.18+Z)*d1;
      const dy=(Math.abs(local)*.106+Z*.185)*d1;
      out[i]=pos[i]+dx;out[i+1]=pos[i+1]+dy;out[i+2]=pos[i+2]+dz;
      no[i]=norm[i]+(dx*6.14)*norm[i+2];
      no[i+1]=norm[i+1]-(norm[i]*local+norm[i+2]*(local*bias+Z))*mask[j+4];
      no[i+2]=norm[i+2];
      hi=Math.max(hi,Math.abs(dx))
   }
   p.needsUpdate=true;n.needsUpdate=true
 }
 d.still=still;
 if(m.shown){if(m.frame!==m.advance){m.frame=m.advance;m.shown.length=0}m.shown.push([o.name,offsets.length,hi,d.root])}
 return d.g
}

// All facial and fabric targets remain available to the mixer. A software renderer
// otherwise compiles the same large material for every morph-count combination.
function localStage(renderer){
 // Reuse a compact shader layout for every outfit and morph target count.
 const soft=true; // stage active morphs once for both shadow and colour passes, including ANGLE on D3D11.
 const stash=new WeakMap();
 const stage=o=>{
   let src=o.geometry,prev=stash.get(o);
   if(prev?.source===src)return prev;
   const source=src,geom=new T.BufferGeometry();
   for (let [k,att]of Object.entries(src.attributes))geom.setAttribute(k,att);
   geom.setIndex(src.index);geom.groups=src.groups;geom.drawRange=src.drawRange;geom.boundingSphere=src.boundingSphere;geom.boundingBox=src.boundingBox;
   const morph=src.morphAttributes;
   const cluster=[];
   for(const [k,attrs]of Object.entries(morph)){
     if(!attrs.length||!src.getAttribute(k))continue;
     const basis=source.getAttribute(k),buffer=basis.clone();buffer.setUsage(T.DynamicDrawUsage);
     geom.setAttribute(k,buffer);
     cluster.push({base:basis,dst:buffer,layers:attrs,lastVersion:-1});
   }
   const rec={geom,cluster,source,weights:[],last:[]};
   const cleanup=()=>{src.removeEventListener('dispose',cleanup);geom.dispose();stash.delete(o)};
   src.addEventListener('dispose',cleanup);
   stash.set(o,rec);return rec
 };
 function prepare(o){
    const d=stage(o),w=o.morphTargetInfluences||[];
    if(d.geom.index!==d.source.index)d.geom.setIndex(d.source.index); if(!d.cluster.length)return d.geom;
    let changed=d.last.length!==w.length;
    for(let i=0;i<w.length;i++){if(d.last[i]!==w[i])changed=true;d.last[i]=w[i]}
    const relative=d.source.morphTargetsRelative;
    let anchor=1.;if(!relative)for(const x of w)anchor-=x;
    for(const c of d.cluster){
       if(!changed&&c.lastVersion===c.base.version)continue;
       const from=c.base.array,z=c.dst.array;
       if(anchor===1)z.set(from);
       else for(let i=0;i<z.length;i++)z[i]=from[i]*anchor;
       for(let k=0;k<w.length;k++){
           const val=w[k];
           if(!val||!c.layers[k])continue;
           const layer=c.layers[k].array;
           for(let i=0;i<z.length;i++)z[i]+=val*layer[i];
       }
       c.lastVersion=c.base.version;c.dst.needsUpdate=true
    }
    return d.geom;
 }
 return (scene,run)=>{
   const orig=[];
   scene.traverseVisible(o=>{
     if(!o.isMesh||!o.geometry.attributes.position)return;
     const src=o.geometry;
     if(soft&&o.morphTargetInfluences?.length){
       orig.push([o,src]);o.geometry=prepare(o)
     }
     if(o.userData.wisp239){
       if(o.geometry===src)orig.push([o,src]);
       o.geometry=bendFringe239(o,o.geometry,src)
     }
     const geo=o.geometry;
     if(geo.attributes.color&&geo.getAttribute('atelierDye')!==geo.attributes.color)geo.setAttribute('atelierDye',geo.attributes.color);
     if(geo.getAttribute('atelierRest')!==src.attributes.position)geo.setAttribute('atelierRest',src.attributes.position);
   });
   try{return run()}finally{for(const [o,g]of orig)o.geometry=g}
 }
}

export function atelier(renderer,scene,camera,options={}){
 const drawLocal=localStage(renderer);
 const targets=new WeakMap(),sources=new WeakMap();
 const opts={shadow:true,scale:1.6,ink:1,ao:1,exposure:1,floor:true,shadowSize:2048,...options};
 const ls=opts.shadowSize;
 const sun=new T.OrthographicCamera(-1.,1.,1.,-1.,.25,5.);
 const depth=new T.WebGLRenderTarget(ls,ls,{minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 depth.depthTexture=new T.DepthTexture(ls,ls,T.UnsignedIntType);
 const shadowMat=new T.MeshDepthMaterial({side:T.DoubleSide});
 const gbuffer=new T.WebGLRenderTarget(4,4,{count:2,type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:true,stencilBuffer:false});
 const composite=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const lightVP=new T.Matrix4();
 const common={look246:U(0),arcInk:U(studyAtlas()),lustreLevel:U(0),flowMatch:U(0),softLocks:U(0),softPortrait:U(1),lightVP:U(lightVP),lightDepth:U(depth.depthTexture),castShadow:U(1.),lightVec:U(new T.Vector3(-.427,.635,.786).normalize()),distanceToTarget:U(4)};
 const uniforms={look246:common.look246,key246:common.lightVec,hair245:U(new T.Vector4()),softPortrait:common.softPortrait,beauty:U(gbuffer.textures[0]),guide:U(gbuffer.textures[1]),size:U(new T.Vector2()),unitScale:U(1000),ink:U(1),aoLevel:U(1),exposure:U(1),alphaMode:U(0),look:U(1),baseTop:U(new T.Vector3(.718,.763,.858)),baseBot:U(new T.Vector3(.845,.871,.925)),bottom:U(new T.Vector3()),groundX:U(new T.Vector3()),groundY:U(new T.Vector3()),floorCenter:U(new T.Vector3()),floorDir:U(new T.Vector3())};
 const soles=[new T.Vector3(.115,0,-.049),new T.Vector3(.114,0,.058),new T.Vector3(-.115,0,-.049),new T.Vector3(-.114,0,.058)];
 uniforms.soleContacts=U(soles);
 let feet=[],microphone=[];
 const plane=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms,glslVersion:T.GLSL3,vertexShader:screenVert,fragmentShader:screenFrag,depthWrite:false,depthTest:false}));
 plane.frustumCulled=false;composite.add(plane);
 const frame=new T.WebGLRenderTarget(4,4,{depthBuffer:false,stencilBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
 const resolved=new T.Scene();
 const resolver=new T.Mesh(plane.geometry,new T.ShaderMaterial({uniforms:{frame:U(frame.texture),size:uniforms.size,outputSize:U(new T.Vector2())},glslVersion:T.GLSL3,vertexShader:screenVert,fragmentShader:resolveFrag,depthWrite:false,depthTest:false}));resolver.frustumCulled=false;
 resolved.add(resolver);
 const set=new Set(),faceMaps=new Map();
 let cleanRose;
 // Share each face map between the shaded and standard materials. No
 // reloading the model, no changes to the active clip or spring history.
 function cheeks(image){
   for(const [orig,{source,shader}] of faceMaps){
     if(image&&!cleanRose){
       cleanRose=source.clone();cleanRose.source=new T.Source(image);
       cleanRose.flipY=false;cleanRose.needsUpdate=true
     }
     const tex=image?cleanRose:source;
     if(orig.shadeMultiplyTexture===orig.map)orig.shadeMultiplyTexture=tex;
     orig.map=tex;shader.uniforms.pigment.value=tex;
   }
 }
 function decorate(mat){
   if(targets.has(mat))return targets.get(mat);
   let color=mat.color||new T.Color(0xffffff);
   if(mat.map){
     const level=Math.min(8,renderer.capabilities.getMaxAnisotropy());
     if(mat.map.anisotropy!==level){mat.map.anisotropy=level;mat.map.needsUpdate=true;}
   }
   let m=new T.ShaderMaterial({uniforms:{...common,tint:U(color),style:U(kind(mat.name)),filaments:U(({ 'Hair.Cascade':153,'Hair.Occiput':211,'Hair.Sweep':262,'Hair.Gather':309,'Hair.Silk':203,'Hair.Glaze':63,'Hair.Ebb':78,'Hair.CapFlow':256 })[mat.name]||156),lanes:U(mat.name==='Hair.Silk'?16:mat.name==='Hair.Gather'?12:mat.name==='Hair.Sweep'?20:9),isPanel:U(mat.name==='Hair.Silk'?1:0),swept:U(mat.name==='Hair.Occiput'?3:mat.name==='Hair.Sweep'?2:mat.name==='Hair.Gather'?1:mat.name==='Hair.Cascade'?-1:0),textured:U(mat.map?1:0),pigment:U(mat.map||null),grainDetail:U(mat.normalMap||null),textileORM:U(mat.roughnessMap||null),reliefDepth:U(mat.normalMap?Math.abs(mat.normalScale.x):0)},glslVersion:T.GLSL3,vertexShader:vs,fragmentShader:fs,side:T.DoubleSide,vertexColors:false});
   m.defaultAttributeValues.atelierDye=[1,1,1];m.uniforms.takeDye=U(mat.vertexColors?1:0);m.uniforms.originalSide=U(mat.side??T.FrontSide);m.name='01 / '+mat.name;
   m.uniforms.sheetStyle=U(({'Hair.Folio':1,'Hair.Frame':2,'Hair.Knot':3,'Hair.Long':4,'Hair.Nape':5,'Hair.Liner':6})[mat.name]||0);
   if(mat.name.startsWith('Hair.Long'))m.uniforms.sheetStyle.value=4;
   if(mat.name==='Hair.Crown233')m.uniforms.sheetStyle.value=7;
   if(mat.isOutline || mat.visible===false)m.visible=false;
   if(mat.map&&['Face','Skin.Lid'].includes(mat.name))faceMaps.set(mat,{source:mat.map,shader:m});
   targets.set(mat,m);set.add(m);return m
 }
 function enable(root,on=true){
  microphone=[];
  feet=['leftFoot','leftToes','rightFoot','rightToes'].map(k=>root.getObjectByName(k));
  root.traverse(n=>{
   if(!n.isMesh||!n.material)return;
   if(n.name.startsWith('Headset_Boom'))microphone.push(n);
   if(!sources.has(n)){
    const orig=n.material,use=Array.isArray(orig)?orig.map(decorate):decorate(orig);
    sources.set(n,{orig,use});
   }
   const pair=sources.get(n);
   if(n.userData.teaWorn&&n.userData.teaFabric){
    n.material=on?decorate(n.userData.teaFabric):n.userData.teaFabric
   }else n.material=on?pair.use:pair.orig;
  });
 }
 function render(x={}){return drawLocal(scene,()=>renderView(x))}
 function renderView(x={}){
  common.lustreLevel.value=x.lustre||0;common.flowMatch.value=x.flowMatch?1:0;common.softLocks.value=x.locks??opts.locks??1;common.softPortrait.value=x.portrait??opts.portrait??1;
  const size=renderer.getDrawingBufferSize(new T.Vector2());
  resolver.material.uniforms.outputSize.value.copy(size);
  size.multiplyScalar(x.scale??opts.scale).round();
  const target=uniforms.size.value;
  if(!size.equals(target)){gbuffer.setSize(size.x,size.y);frame.setSize(size.x,size.y);target.copy(size)}
  const span=(camera.top-camera.bottom)/camera.zoom;
  const width=(camera.right-camera.left)/camera.zoom;
  uniforms.unitScale.value=size.y/span;
  uniforms.ink.value=x.ink??opts.ink;
  uniforms.aoLevel.value=x.ao??opts.ao;
  uniforms.exposure.value=x.exp??opts.exposure;
  uniforms.alphaMode.value=x.alpha?1:0;
  if(x.tone==='night'){
   uniforms.baseTop.value.set(.049,.067,.16);uniforms.baseBot.value.set(.20,.237,.355);uniforms.look.value=.093;
  }else if(x.tone==='plum'){
   uniforms.baseTop.value.set(.865,.818,.846);uniforms.baseBot.value.set(.994,.954,.943);uniforms.look.value=.94;
  }else if(x.tone==='mint'){
   uniforms.baseTop.value.set(.488,.805,.817);uniforms.baseBot.value.set(.897,.948,.966);uniforms.look.value=.77;
  }else{
   uniforms.baseTop.value.set(.715,.75,.846);uniforms.baseBot.value.set(.824,.846,.901);uniforms.look.value=1.;
  }
  const oldBg=scene.background;
  scene.background=null;renderer.setClearColor(0,0);
  camera.updateMatrixWorld(true);
  const q=camera.quaternion;
  const forward=uniforms.floorDir.value.set(0,0,1).applyQuaternion(q);
  uniforms.bottom.value.copy(camera.position);
  uniforms.groundX.value.set(width,0,0).applyQuaternion(q);
  uniforms.groundY.value.set(0,span,0).applyQuaternion(q);
  // Store half-float depth relative to the character's centre along
  // the actual view axis. The length of the camera's position can
  // exaggerate the offset with portrait framing or steep elevation.
  common.distanceToTarget.value=camera.position.dot(forward)-forward.y*(span<.67?1.384:.85);
  const center=new T.Vector3(0,.836,0);
  if(x.key)common.lightVec.value.fromArray(x.key).normalize();
  else common.lightVec.value.set(-.46,.623,.844).normalize();
  const heading=common.lightVec.value.clone().applyQuaternion(q);
  sun.position.copy(center).addScaledVector(heading,2.72);
  sun.lookAt(center);sun.updateMatrixWorld(true);
  lightVP.multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse);
  common.castShadow.value=opts.shadow?1:0;
  if(opts.shadow){
   renderer.setRenderTarget(depth);
   // Exclude only the boom from the shadow map. A hard travelling
   // dot reads like a mark on the jaw. The microphone still receives light,
   // ambient contact and shadows from the bangs, and stays in the colour pass.
   const visible=microphone.filter(n=>n.visible);
   for(const n of visible)n.visible=false;
   scene.overrideMaterial=shadowMat;
   try{renderer.render(scene,sun)}
   finally{scene.overrideMaterial=null;for(const n of visible)n.visible=true}
  }
  renderer.setRenderTarget(gbuffer);renderer.render(scene,camera);
  if(feet.every(j=>j?.isBone)&&feet.length===4){
    for(let i=0;i<4;i++){
      soles[i].set(i<2?-.003:.003,i%2?-.031:-.1,i%2?0.:-.015).applyMatrix4(feet[i].matrixWorld);
    }
    uniforms.floorCenter.value.set(0,0,0);
    for(const p of soles) uniforms.floorCenter.value.addScaledVector(p,.25);
  }
  renderer.setRenderTarget(frame);renderer.render(composite,ortho);
  renderer.setRenderTarget(null);renderer.render(resolved,ortho);scene.background=oldBg;
 }
 function dispose(){
   common.arcInk.value.dispose();cheeks(null);faceMaps.clear();cleanRose?.dispose();cleanRose=null;
   set.forEach(m=>m.dispose());set.clear();
   gbuffer.dispose();frame.dispose();resolver.material.dispose();depth.dispose();plane.geometry.dispose();plane.material.dispose();shadowMat.dispose();
 }
 return {enable,render,dispose,opts,uniforms,cheeks,inspect246:run=>drawLocal(scene,run)}
}

// R233 look study only. The atlas is defined in the existing fringe UV slots.
// Values are per lock, in millimetres in the bind pose. One side of the
// reflection falls away softly and the scalloped edge faces the tips.
function studyAtlas() {
 const N=176,W=N*13,H=640,bytes=new Uint8Array(4*W*H);
 const sat=t=>Math.max(0,Math.min(1,t));
 const smooth=(a,b,t)=>{const x=sat((t-a)/(b-a));return x*x*(3-2*x)};
 const sq=x=>x*x;
 const bell=x=>Math.exp(-x*x);
 // middle, half width, lower edge at centre, tilt, drop at ends, brightness,
 // height of light, small neighbouring glints [middle, width, offset, amount].
 const map=[
  [.465,.295,1500.2,-3.75,12.2,1,12.5,[[.104,.027,-3.8,.43],[.810,.028,-6,.63]]],
  [.37,.092,1490.6,1.6,3.5,.56,6.2,[[.151,.041,-2.4,.37]]],
  [.491,.092,1492,-1,3.8,.68,6.9,[[.32,.056,6,.45]]],
  null,null,
  [.488,.221,1490,-3.1,5.7,.63,7.6,[[.166,.056,3.5,.54],[.792,.08,-4,.51]]],
  [.398,.171,1484.9,-3.7,8.5,.77,12,[[.692,.135,-8.1,.84],[.168,.027,2.8,.57]]],
  [.29,.214,1467,-4,2.4,.24,8,[]],
  [.537,.252,1491,-3.2,5.1,.66,7.2,[[.201,.049,4,.43],[.821,.028,-2.7,.37]]],
  [.469,.18,1484.6,-4.3,8,.87,10.5,[[.72,.045,-6.2,.69],[.232,.018,1.5,.56]]],
  [.409,.18,1475,-3,3.3,.35,6.3,[]],
  null,null];
 for(let i=0;i<13;i++){
  const row=map[i]; if(!row)continue;
  const [ctr,w,y0,tilt,drop,power,spread,echoes]=row;
  for(let j=0;j<N;j++){
   const u=((j+.5)/N-.043)/.914;
   if(u<0||u>1)continue;
   const x=(u-ctr)/w,across=Math.abs(x),edge=smooth(0,.13,u)*smooth(1,.84,u);
   const bend=1-Math.sqrt(Math.max(0,1-Math.min(1,sq(x))));
   const lower=y0+tilt*x-drop*bend+.92*Math.sin(4.2*x+i)*sq(x)+.4*Math.sin(6.22*x+i);
   const fall=smooth(1.038,.905,across);
   const feather=.96+.04*Math.cos(17*u+i)+.04*bell((x+.65)/.13);
   const zone=edge*power;
   for(let l=0;l<H;l++){
    const y=1400+160*(l+.5)/H;
    const idx=4*(l*W+i*N+j);
    const crest=(y-lower);
    const sunlight=bell((y-y0-9-tilt*x)/26)*(.38+.62*bell(.69*x));
    const ink=smooth(-.95,.88,crest)*bell((crest-.2)/(spread*(1+.24*Math.sin(3*x+1.7*i))))*fall;
    let dots=0;
    for(const [cx,width,dy,s] of echoes){
      const xx=(u-cx)/width;
      if(Math.abs(xx)>1.6)continue;
      const yy=y-y0-dy;
      dots=Math.max(dots,s*bell(xx*.91)*bell(yy/(spread*.9))*smooth(-1,.45,yy+4.2*sq(xx)));
    }
    // Thin broken accents parallel to the hair next to the curved end.
    const wing=bell((x+.89)/.082)*bell((crest-3.2)/11)*.52+bell((x-.921)/.061)*bell((crest-1.1)/7.4)*.23;
    bytes[idx]=Math.round(255*sat(zone*sunlight));
    bytes[idx+1]=Math.round(255*sat(zone*Math.max(ink*feather,wing,dots)));
    bytes[idx+2]=Math.round(255*sat(zone*fall*bell((crest-2)/3.6)*smooth(-.82,.3,crest)));
    bytes[idx+3]=255;
   }
  }
 }
 const t=new T.DataTexture(bytes,W,H,T.RGBAFormat,T.UnsignedByteType);
 t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.needsUpdate=true;
 return t;
}
