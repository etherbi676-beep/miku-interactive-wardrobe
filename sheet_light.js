// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// Matte light on separate swept planes, the UV carries the resting values.
export const sheetLight=/* glsl */`
    vec3 halo=normalize(formN);
    float graded=mix(dot(halo,L),lit,.67);
    float key=.34*smoothstep(-.54,.09,graded)+.43*smoothstep(-.23,.65,graded)+.23*smoothstep(.04,.81,graded);
    float shade=.065+.935*key*(.21+.79*s);
    result=c*mix(vec3(.432,.578,.723),vec3(1.037,1.023,1.019),shade);
    result+=vec3(.041,.083,.096)*rim2;
    bool framing=sheetStyle>1.5&&sheetStyle<2.5;
    float az=atan(p.x,p.z+.003);
    float yLine=1.492+.011*abs(sin(az))+.0018*sin(7.*az+.43);
    float w=.0048+.0018*sin(10.*az+.75)+.0023*pow(max(.0,cos(21.*az+2.)),3.);
    float localU=fract(coord.x*(framing?13.:16.));
    float shift=.002*cos(24.*az)+.0023*cos(9.*az+.64)+.0015*sin(localU*11.27);
    float stripY=abs(p.y-yLine+.0016*sin(35.*az+.1)+shift);
    w+=.0036*smoothstep(.68,.94,sin(6.7*az+1.48))*sin(2.77*localU);
    w-=.0025*smoothstep(.04,.76,cos(55.*az));
    // The reflection is broken by each sheet edge instead of following
    // the silhouette as a continuous plastic band.
    float facing=smoothstep(-.03,.76,dot(n,h));
    float index=floor(coord.x*(framing?13.:16.));
    float directional=.53+.47*smoothstep(-.41,.87,cos(az*3.85+.8));
    float whisker=pow(smoothstep(.0,1.,cos(localU*11.6-index*1.27)),5.);
    w+=.0037*whisker;
    float shineMask=(1.-smoothstep(w-.0018,w+.0014,stripY))*smoothstep(.19,.94,c.g)*(.23+.77*shade);
    if(sheetStyle==1.){
        float luma=smoothstep(.38,.81,c.g);
        float painted=.58+.42*smoothstep(.10,.52,lit);
        float grad=smoothstep(-.31,.51,graded);
        vec3 brush=c*mix(vec3(.376,.625,.764),vec3(1.024,.989,.991),(.18+.82*grad)*(.39+.61*s));
        float upperRoot=smoothstep(1.465,1.524,p.y);
        result=mix(result,brush,.46*(1.-upperRoot));
        // Keep the tonal roll on the crest and the small graphic flashes separate.
        float b=localU*2.-1.;
        float gate=smoothstep(.015,.155,localU)*(1.-smoothstep(.646,.814,localU));
        float wide=mix(.0015,.0043,.5+.5*sin(index*1.94-.4));
        float glitter=pow(smoothstep(.1,.94,cos(11.7*b-.6+.79*index)),5.)*.0048;
        float stepY=.0016*sin(index*1.81+.1)+.0041*(b+.19)*sin(index*2.14)+.0014*sin(15.4*b+index*2.67);
        float lineY=p.y-yLine+.005+.003*sin(9.1*az+.32)+stepY;
        float baseGleam=smoothstep(-wide-.0016,-wide,lineY)*(1.-smoothstep(wide,wide+.0018,lineY));
        float flare=smoothstep(-wide-glitter-.0011,-wide-glitter,lineY)*(1.-smoothstep(wide+glitter,wide+glitter+.0011,lineY));
        float weave=.47+.53*smoothstep(-.67,.55,sin(index*4.41+1.9*b)+.59*sin(index+19.*b));
        float gap=.63+.37*smoothstep(.0,.18,abs(b+.23+.24*sin(index)));
        result=mix(result,vec3(.632,.942,.892),(.103*baseGleam+.112*flare)*(1.-upperRoot)*gate*luma*painted*weave*gap*(1.-smoothstep(-.038,.012,p.z)));
        shineMask*=.24*(1.-upperRoot);
    }
    if(sheetStyle>5.5||framing||sheetStyle==3.)shineMask=0.;
    if(sheetStyle==3.){
      float bank=abs(coord.x-.5)*2.;
      float split=exp(-sq((bank-.19)/.142));
      float broad=smoothstep(.23,.86,coord.y);
      result+=vec3(.041,.036,.029)*split*broad;
      shineMask*=.36;
    }
    if(sheetStyle==4.){
      // The strongest response is at bends, across the flow. Shape the
      // glint by the view and the section, not by fixed world height.
      float lobe=pow(sat(1.-ts*ts),32.);
      float cycle=coord.x*6.2831853;
      float across=.45+.55*smoothstep(-.45,.98,cos(7.*cycle+coord.y*3.4));
      float rise=.12+.88*smoothstep(.05,.92,nv);
      float reflectance=.28+.72*smoothstep(-.2,.91,lit);
      vec3 dark=vec3(.33,.48,.611);
      float fixedLight=.49*smoothstep(-.35,.25,lit)+.51*smoothstep(-.52,1.,lit);
      result=c*mix(dark,vec3(1.025,1.01,1.015),.165+.835*fixedLight*(.455+.545*s));
      vec3 warm=vec3(.611,.949,.912);
      float moving=rise*reflectance*(.67+.33*s)*lobe*across;
      result=mix(result,warm,.22*moving);
      result+=vec3(.079,.142,.151)*rim2;
      shineMask=0.;
    }
    if(framing){
      float cheek=smoothstep(.049,.071,p.z)*(1.-smoothstep(1.325,1.395,p.y));
      result=mix(result,vec3(.369,.723,.755),.193*cheek);
      float front=smoothstep(.017,.086,p.z);
      result+=front*vec3(.014,.032,.027)*smoothstep(.15,.86,lit);
    }
    result=mix(result,vec3(.711,.978,.922),shineMask*mix(.258,.424,framing?1.:0.)*(.61+.39*facing)*directional);
`;
