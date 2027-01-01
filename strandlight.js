// Miku Interactive Wardrobe · ETHER · Noncommercial study and modification only. See LICENSE.
// Small changes of value in the direction of growth provide the grain.
// The dominant shadow is one large painted plane shared by adjacent sheets.
// The strand direction is fixed to the surface, even when the head turns.
export const strandLight=/* glsl */`
   vec3 whole=normalize(formN);
   bool crossComb=swept>1.5;
   bool head=style==3;
   float knot=exp(-sq((abs(p.x)-.077)/.04)-sq((p.y-1.512)/.037)-sq((p.z+.052)/.035));
   float dome=head?1.:(1.-smoothstep(.081,.134,abs(p.x)))*smoothstep(1.411,1.494,p.y);
   float arch=smoothstep(1.327,1.472,p.y)*dome;
   vec3 fieldN=normalize(mix(n,whole,dome*.46+.22*arch)+vec3(.00001));
   float group=dot(L,fieldN);
   float nvHead=max(0.,fieldN.z);
   float u=coord.x,vv=coord.y;
   float run=crossComb?u:vv;
   float x=crossComb?vv:u;
   // The central part is a non-rectilinear UV chart. Use the identical
   // streamline coordinate used by sweep_ink.strokes, including the
   // displacement on each side. Otherwise the grain crosses at a bias.
   if(swept>2.5){
       float q=2.*u-1.;
       float seam=.032*sin(vv*13.73+.69)+.021*cos(8.94*vv-.81)
          +.017*cos(33.6*vv+1.12)+.0097*sin(55.13*vv)+.0055*cos(107.*vv+.3);
       float d=abs(q-seam);
       float signPart=tanh(12.*(q-seam));
       float inner=1.-smoothstep(.0,.293,d);
       x=vv+.035*inner*smoothstep(.144,.55,vv)*(1.-smoothstep(.57,.891,vv));
       x+=.066*smoothstep(.0,.454,d)*(1.-smoothstep(.537,1.,d))*(vv-.36);
       x+=.017*signPart*cos(13.4*vv+1.08)*smoothstep(.0,.213,d)+.016*sin(6.53*vv+.44)*sin(4.7*d);
       x+=.019*cos(11.3*vv+.7-3.22*q)*smoothstep(.15,.5,d);
       float odd=smoothstep(.09,.208,vv)*(1.-smoothstep(.657,.82,vv));
       x+=odd*(.026*sin(19.2*vv+.46)+.016*cos(22.7*vv+.41))*signPart*(1.-smoothstep(.119,.51,d));
       x+=odd*.021*cos(13.7*vv+1.38)*smoothstep(.029,.36,d)*signPart;
       run=d;
   }
   if(swept<-.5){
       float beta=(u-.5)*6.2831853;
       x+=.15915494*(.12*sin(beta*2.-vv*3.3)+.083*cos(3.*beta+2.*vv)
           +.048*cos(6.*beta+vv*5.2)+.052*sin(8.*beta-.57-vv*2.)+.09*vv);
   }
   float az=atan(p.x,p.z+.004);
   float gap=dot(c,vec3(.26,.56,.18))-.593;
   float accent=clamp(gap*1.6,-.56,.49);
   float roots=1.-smoothstep(.024,.141,run);
   float taper=smoothstep(.67,1.,run);
   float neck=(1.-smoothstep(1.309,1.455,p.y))*dome;
   float slide=sin(13.*az-.57)+.43*sin(8.*az+.32);
   float mark=head?lanes:9.;
   float phase=x*mark*6.2831853;
   float p0=phase+.19*sin(7.*run+.72*phase)+.25*run;
   float p1=phase*3.2+.42*cos(p0*.87)+.43*run;
   float grainGate=head?(swept>2.5?.688:.74):(swept<-.5?.605:.498);
   float lineA=(cos(p1)+.74*cos(1.673*p1+.7*run)+.28*cos(2.53*p1-1.2*run))*grainGate;
   // Attenuate the short fibres before they become glitter at small screen sizes.
   float zeta=x*filaments;
   float wav=zeta+.048*sin(2.*p0+.9*run)+.057*sin(1.24*p0-run);
   float rate=fwidth(wav);
   float nib=(1.-smoothstep(.07,.49,rate))*sin(6.2831853*wav+.15*lineA);
   float fine=(1.-smoothstep(.05,.3,rate))*cos(9.46*wav+.24*sin(.87*wav)+.77*run);
   float micro=(.63*nib+.32*fine)*grainGate;
   // Three lightly graded flats, cool understroke and little specular.
   float rootshade=(.133*roots+.172*taper)*isPanel;
   float litPlane=group*.69+lit*.31+.085*accent;
   float key=smoothstep(-.19,.068,litPlane)*.67+.33*smoothstep(-.43,.95,litPlane);
   float ambient=head?.36:.582;
   float capLight=key*(ambient+(1.-ambient)*smoothstep(.08,.88,s));
   float stepUp=smoothstep(.39,.925,litPlane)*.43+.57*smoothstep(.408,.607,litPlane+.094*lineA+.276*accent);
   float exposure=capLight*(.808+.192*stepUp)-.143*neck-.082*knot-rootshade*.56;
   vec3 umbra=vec3(.093,.312,.421);
   vec3 soft=vec3(.143,.594,.642);
   vec3 mainColor=vec3(.321,.769,.763);
   result=mix(umbra,soft,smoothstep(-.086,.59,exposure));
   result=mix(result,mainColor,smoothstep(.52,1.005,exposure));
   // Tone is interpolated in log-painted regions. A pale pigment is
   // independent of the specular lobe and stays put through a turn.
   vec3 local=c-vec3(.33,.751,.753);
   result+=local*vec3(.452,.517,.52)*(.661+.339*max(0.,exposure));
   result+=vec3(.016,.016,.012)*(lineA*.63+micro)*(.39+.61*capLight);
   // Short broken value strokes. Their taper comes from phase, so they
   // stay in a lock and turn with it instead of sliding over the screen.
   float fiber0=sin(p1*.748+.57*cos(p0*1.7-.86*run));
   float fiber1=sin(p1*1.873-.23*cos(p0*2.34-run)+.71);
   float groupA=smoothstep(-.24,.776,cos(p0*1.846-.7)*.61+sin(11.*run+.42*p0));
   float brightFiber=smoothstep(.684,.961,.77*fiber0+.28*fiber1+.096*micro);
   float darkFiber=smoothstep(.62,.97,-.79*fiber0-.23*fiber1-.067*micro);
   float density=grainGate*(1.-smoothstep(.3,1.1,fwidth(p1)))*(.47+.53*capLight);
   result+=vec3(.075,.062,.044)*brightFiber*groupA*density;
   result-=vec3(.036,.063,.057)*darkFiber*(1.-groupA)*density;
   result+=vec3(.011,.033,.056)*bounce;
   result+=vec3(.014,.015,.046)*neck;
   result+=vec3(.026,.027,.021)*taper*isPanel;
   // Short runs of value nested inside each cel plane. The shapes are
   // parallel to the painted direction. Frequency derivatives naturally
   // silence them in the distance, avoiding a shimmer on shallow angles.
   float runWave=run*6.283185;
   float j=p0*2.84+.29*sin(phase*1.7+runWave*.56)+.16*sin(runWave*.91+p0);
   float j1=2.687*j+.41*sin(.623*j+.58*runWave);
   float knife=abs(sin(j1)*.787+sin(.793*j1+.24*runWave)*.27);
   float pass=(1.-smoothstep(.27,1.718,fwidth(j1)))*(swept>2.5?.59:1.);
   float swath=sin(j*.582-.23)*.37+.49*cos(1.126*runWave+1.263*j+.36)+.24*sin(1.794*j);
   float chisel=(1.-smoothstep(.063,.28,knife))*smoothstep(.14,.705,swath)*pass;
   float hi=smoothstep(.69,.98,cos(j+.36*sin(1.08*j)))*smoothstep(-.17,.761,-swath);
   float valueGate=smoothstep(.09,.45,run)*(.64+.36*exposure);
   valueGate*=grainGate*(1.-smoothstep(1.1,2.78,fwidth(j)));
   result-=chisel*vec3(.084,.130,.119)*valueGate;
   result+=hi*vec3(.078,.065,.039)*valueGate;
   // Tint the creases toward ink. Leave a more mint-coloured dry top.
   float cavity=smoothstep(.537,.743, -accent+.411*(1.-s)+.07*lineA+.29*taper);
   result-=vec3(.071,.084,.044)*cavity;
   result+=vec3(-.011,.001,.013)*(1.-smoothstep(.231,.862,exposure));
   float tight=abs(ts);
   float incoming=smoothstep(.093,.852,group)*smoothstep(.31,.91,s);
   float across=clamp(.44+.52*lineA+.15*micro,0.,1.);
   float edge=smoothstep(.66,.95,fill)*smoothstep(.36,.944,f);
   result+=vec3(.078,.103,.08)*edge*(.69+.31*across);
   if(head && isPanel>.5){
      float back=smoothstep(.009,.071,-p.z);
      float lane=floor(16.*u);
      float xc=fract(16.*u)-.5;
      float a0=2.21*lane+sin(4.13*run-1.1);
      float travel=xc+.134*cos(4.21*run+.91*lane)-.09*sin(9.4*run+a0);
      float band=smoothstep(.27,.59,run)*(1.-smoothstep(.848,.986,run));
      float alcove=exp(-sq((travel-.193)/(.062+.03*cos(a0))));
      float lip=exp(-sq((travel-.121)/.022));
      float arcs=smoothstep(-.36,.94,sin(9.74*run+lane+.33*lineA));
      result+=back*band*(vec3(.035,.041,.034)*lip*(.38+.62*arcs)
            -vec3(.056,.086,.067)*alcove*(.59+.41*arcs));
   }
   if(head){
     // A broken, dry brush mark crosses several related locks together.
     // Raise it on the temples; the parted rear has a separate response.
     float shift=.0021*cos(8.*az+.6)+.0041*sin(5.*az-1.63)+.0023*slide;
     float bend=cos(21.*az+.19)+.47*cos(39.*az+2.4);
     float side=abs(sin(az));
     float level=1.482+.016*side+shift+.016*(L.y-.527)+.0042*dot(fieldN,h);
     float frag=.63*sin(57.*az+.7)+.29*cos(77.*az-1.23)+.22*lineA+.33*micro;
     float offset=p.y-level+.00228*bend+.0021*frag+.0047*(tight-.52);
     float halfWidth=.00213+.00159*bend+.00157*frag;
     float litTip=1.-smoothstep(-.00088,.00076,abs(offset)-halfWidth);
     float split=smoothstep(-.53,.61,cos(11.*az-.97)+.72*cos(26.*az+.31)+.31*lineA);
     float mirror=smoothstep(-.13,.7,dot(fieldN,h))*(.34+.66*smoothstep(.04,.88,s));
     float lights=exp(-sq(offset/.012))*.025+litTip*split*.227;
     lights+=.081*exp(-sq((offset+.0063)/.00116))*smoothstep(.36,.84,frag);
     float occ=smoothstep(.035,.107,-p.z)*min(1.,swept);
     result=mix(result,vec3(.765,.982,.925),lights*mirror*(1.-occ));
     if(occ>.0){
        float rad=abs(p.x)+.015*fieldN.x-.015*(1.-arch);
        float stroke=exp(-sq((rad-.041-.006*lineA)/.022));
        float hval=exp(-sq((tight-.12)/.181));
        float strokeLight=.064*hval+.069*stroke;
        // The reflected contour breaks up at the parting. Catch very fine
        // strokes at the comb rather than lighting the entire hemisphere.
        float combMark=sin(2.02*p1+.09*phase+.24*runWave)+.41*fine+.30*sin(1.496*j1);
        float ink=pass*smoothstep(.44,1.41,combMark);
        strokeLight+=ink*stroke*.258*smoothstep(.16,.79,litPlane);
        result=mix(result,vec3(.625,.956,.924),occ*incoming*strokeLight*(.62+.38*across+.32*micro));
     }
   }else{
     // Group a few hand-tapered occlusion strokes inside the main
     // sweep, allowing open uninterrupted colour in between. The broad
     // and the fine ridges share material space, including the seam.
     float theta=(x-.5)*6.283185307;
     float mainPly=swept<-.5?1.:0.;
     float order=8.*theta+.51*sin(3.*theta+.47-4.1*run)+.35*cos(5.*theta+6.8*run);
     float region=.43*cos(.5*runWave+2.*theta)+.57*sin(5.*theta+8.7*run-.61);
     float dist=cos(order+.7*sin(theta+runWave-.4));
     float taperRun=smoothstep(.092,.201,run)*(1.-smoothstep(.897,.99,run));
     float pointed=smoothstep(.44,.82,region)*smoothstep(.93-.21*region,1.,dist);
     float inkRun=smoothstep(.066,.81,-region)*smoothstep(.939-.226*region*region,.992,-dist);
     float hatch=.5+.5*sin(22.*theta+.72*cos(order*2.)+.5*runWave);
     result+=vec3(.092,.084,.067)*pointed*taperRun*(.47+.53*hatch)*(.48+.52*stepUp)*mainPly;
     result-=vec3(.054,.127,.088)*inkRun*taperRun*(.64+.36*hatch)*mainPly;
     // Loose ponytails carry a low-sheen, narrow reflection in the bend.
     float glint=exp(-sq((tight-.177-.028*lineA)/.081));
     float broken=smoothstep(.07,.975,cos(13.9*p.y+abs(p.x)*6.13+u*.6));
     result=mix(result,vec3(.63,.908,.901),incoming*(.038+.106*glint*broken)*(.48+.52*across));
     float pendulum=.24+.76*smoothstep(-.41,.86,cos(12.6*p.y+4.06*abs(p.x)+.33*p0));
     float middle=smoothstep(.09,.78,litPlane);
     result+=vec3(.019,.041,.033)*(.34+.66*pendulum)*(.55+.45*middle);
     result+=vec3(.012,.021,.032)*rim;
   }
`;
