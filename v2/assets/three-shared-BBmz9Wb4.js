import{g as H,aa as ae,ac as ne,a as Z,ag as Pe,k as we,aJ as Me,aK as Ie,ap as be,az as Re,S as Ne,aq as xe,ar as Fe,R as Te,a5 as $,aL as Ae,an as j,aj as ce,ao as He,u as I,aM as ue,aN as Se,aO as Ue,aP as pe,aQ as Oe,n as ze,aR as _e,aS as Le,r as $e,s as Ce,ax as je,aE as Ge,au as Ve,aF as Xe,aI as Qe,aG as Ye,at as Ke,aH as Ze,aT as qe,aU as Je}from"./three-vendor-CfG19NVQ.js";import{E as et}from"./game-data-LRjdd4Kb.js";const tt={fighter:{hex:"#60a5fa",colorNum:6333946,rimNum:8246268,glyph:"⚔"},priest:{hex:"#fde047",colorNum:16638023,rimNum:16707722,glyph:"✛"},mage:{hex:"#fb923c",colorNum:16486972,rimNum:16628340,glyph:"◆"},necromancer:{hex:"#c084fc",colorNum:12616956,rimNum:14202110,glyph:"☠"},ranger:{hex:"#4ade80",colorNum:4906624,rimNum:8843180,glyph:"➤"},rogue:{hex:"#2dd4bf",colorNum:3003583,rimNum:6220500,glyph:"✦"},druid:{hex:"#a3e635",colorNum:10741301,rimNum:12513892,glyph:"✿"},bard:{hex:"#f472b6",colorNum:16020150,rimNum:16361684,glyph:"♪"},barbarian:{hex:"#f87171",colorNum:16281969,rimNum:16557477,glyph:"▲"},sorcerer:{hex:"#38bdf8",colorNum:3718648,rimNum:8246268,glyph:"⚡"},ninja:{hex:"#818cf8",colorNum:8490232,rimNum:10859772,glyph:"❖"},monk:{hex:"#fbbf24",colorNum:16498468,rimNum:16639626,glyph:"◎"},spider_lord:{hex:"#e879f9",colorNum:15235577,rimNum:15772668,glyph:"✳"}},Ee={hex:"#f8fafc",colorNum:16317180,rimNum:16317180,glyph:"★"};function We(l){return l?tt[l]??Ee:Ee}const de={overworld_spring:{emissiveHex:14208440,emissiveIntensity:.42,envMapIntensity:.88,inkHex:2498328,shadowOpacity:.44,rimStrength:.16,albedoLift:1.3},overworld_winter:{emissiveHex:12110558,emissiveIntensity:.52,envMapIntensity:.84,inkHex:1450032,shadowOpacity:.38,rimStrength:.22,albedoLift:1.34},dungeon_stone:{emissiveHex:14469296,emissiveIntensity:.48,envMapIntensity:.94,inkHex:1446932,shadowOpacity:.48,rimStrength:.22,albedoLift:1.32},dungeon_cave:{emissiveHex:14205092,emissiveIntensity:.48,envMapIntensity:.92,inkHex:1446416,shadowOpacity:.48,rimStrength:.22,albedoLift:1.32},dungeon_crypt:{emissiveHex:12892904,emissiveIntensity:.5,envMapIntensity:.92,inkHex:1512228,shadowOpacity:.48,rimStrength:.24,albedoLift:1.32},dungeon_castle:{emissiveHex:14734014,emissiveIntensity:.48,envMapIntensity:.96,inkHex:1512726,shadowOpacity:.48,rimStrength:.22,albedoLift:1.32}};function dt(l){if(l.userData.heroReadabilityShader)return;const e={uHeroRimColor:{value:new H(16777215)},uHeroRimStrength:{value:.45},uHeroAlbedoLift:{value:1.28}};l.userData.heroReadabilityShader=!0,l.userData.heroReadabilityUniforms=e,l.customProgramCacheKey=()=>"torchmarch_meshy_hero_readability_v1",l.onBeforeCompile=t=>{t.uniforms.uHeroRimColor=e.uHeroRimColor,t.uniforms.uHeroRimStrength=e.uHeroRimStrength,t.uniforms.uHeroAlbedoLift=e.uHeroAlbedoLift,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uHeroRimColor;
        uniform float uHeroRimStrength;
        uniform float uHeroAlbedoLift;`).replace("#include <map_fragment>",`#include <map_fragment>
        diffuseColor.rgb = min(diffuseColor.rgb * uHeroAlbedoLift, vec3(1.0));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float hViewDot = clamp(abs(dot(normalize(vNormal), normalize(vViewPosition))), 0.0, 1.0);
        float hRim = pow(1.0 - hViewDot, 2.85);
        float hTop = 0.5 + 0.5 * normalize(vNormal).y;
        totalEmissiveRadiance += uHeroRimColor * (hRim * uHeroRimStrength + hTop * 0.025);`)}}const ie=new H,st=new H,oe=new H,ot=new H,fe=new H;function ft(l,e,t,s){if(!l.extras.isMeshyLiveHero)return;const o=s??l.extras.heroClassId,a=e==="overworld_spring"||e==="overworld_winter",m=a&&typeof t=="number"&&Number.isFinite(t),i=m?Math.max(0,Math.min(1,t)):e==="overworld_spring"?1:0,r=`${a&&m?`ow:${Math.round(i*50)}`:e}:${o??"none"}`;if(l.root.userData._lastBiomeHarmonyKey===r)return;l.root.userData._lastBiomeHarmonyKey=r;let p,y,w,C,P;if(a&&m){const c=de.overworld_winter,x=de.overworld_spring;ie.setHex(c.emissiveHex).lerp(st.setHex(x.emissiveHex),i),oe.setHex(c.inkHex).lerp(ot.setHex(x.inkHex),i),p=c.emissiveIntensity+(x.emissiveIntensity-c.emissiveIntensity)*i,y=c.envMapIntensity+(x.envMapIntensity-c.envMapIntensity)*i,w=c.shadowOpacity+(x.shadowOpacity-c.shadowOpacity)*i,C=c.rimStrength+(x.rimStrength-c.rimStrength)*i,P=c.albedoLift+(x.albedoLift-c.albedoLift)*i}else{const c=de[e];ie.setHex(c.emissiveHex),oe.setHex(c.inkHex),p=c.emissiveIntensity,y=c.envMapIntensity,w=c.shadowOpacity,C=c.rimStrength,P=c.albedoLift}const T=We(o);s&&(fe.setHex(T.colorNum),ie.lerp(fe,.14),oe.lerp(fe,.18));for(const c of l.tintMeshes){const x=c.baseMat;if(x instanceof ae){x.map&&x.emissiveMap!==x.map&&(x.emissiveMap=x.map,x.needsUpdate=!0),x.emissive.copy(ie),x.emissiveIntensity=p,x.envMapIntensity=y,x.roughness=.72;const k=x.userData?.heroReadabilityUniforms;k&&(k.uHeroRimColor.value.setHex(T.rimNum),k.uHeroRimStrength.value=C,k.uHeroAlbedoLift.value=P)}}const M=l.extras.inkShaderMaterials;if(M)for(const c of M){const x=c.uniforms?.uInkColor;x&&x.value instanceof H&&x.value.copy(oe);const k=c.uniforms?.uColor;k&&k.value instanceof H&&k.value.copy(oe)}l.contactShadow&&l.contactShadow.material instanceof ne&&(l.contactShadow.material.opacity=w)}const G={yawDeg:45,pitchDeg:35,distance:36,near:.5,far:120,defaultFrustumHalfHeight:5.2,minFrustumHalfHeight:3,maxFrustumHalfHeight:13.5,zoomSpeed:.12,followDamping:8.5,snapThresholdWorld:8,shadowFrustumPadding:12,shadowMapSize:1024,overworldYawDeg:45,overworldPitchDeg:40,overworldFollowDamping:5.5,overworldZoomDamping:4.2,overworldLookAhead:1.9,overworldTravelHalfHeight:5.2,overworldEntryHalfHeight:8.8,overworldOverviewHalfHeight:16.5,overworldMinHalfHeight:3.8,overworldMaxHalfHeight:22,overworldFrustumHalfHeight:5.2,occludeFadeOpacity:.48,occludeWallHeightScale:.28,occludeFadeDamping:14,occludeRayPadding:.85};function at(l,e,t,s=new Z){const o=Math.cos(e);return s.set(Math.sin(l)*o*t,Math.sin(e)*t,Math.cos(l)*o*t)}function vt(l,e=!1){if(!l.isTraveling||l.isDwellingInTown||e)return{x:0,z:0};const t=Math.sin(l.yaw),s=Math.cos(l.yaw);let o=t,a=s;if(l.hasTarget&&l.targetX!==void 0&&l.targetZ!==void 0){const i=l.targetX-l.x,r=l.targetZ-l.z,p=Math.hypot(i,r);p>.25&&(o=t*.62+i/p*.38,a=s*.62+r/p*.38)}const m=Math.hypot(o,a)||1;return{x:o/m*G.overworldLookAhead,z:a/m*G.overworldLookAhead}}function it(l=new Z){return at(we.degToRad(G.yawDeg),we.degToRad(G.pitchDeg),G.distance,l)}function xt(l){const e=Math.max(.25,l),t=G.defaultFrustumHalfHeight,s=t*e,o=new Pe(-s,s,t,-t,G.near,G.far);return o.position.copy(it()),o.lookAt(0,0,0),o.updateProjectionMatrix(),o}function bt(l,e,t){const s=Math.max(.25,t),o=e*s;l.left=-o,l.right=o,l.top=e,l.bottom=-e,l.updateProjectionMatrix()}const q=1;function Be(l,e,t){const s=(l+.5)*q,o=(e+.5)*q;return t?t.set(s,0,o):new Z(s,0,o)}function gt(l,e){return{x:l/q-.5,y:e/q-.5}}function yt(l,e){return{tileX:Math.floor(l/q),tileY:Math.floor(e/q)}}const ke={low:{quality:"low",shadowsEnabled:!1,shadowMapSize:256,shadowType:Ie,shadowRadius:1,maxDpr:1.25,msaaSamples:0,drsEnabled:!0,drsMinScale:.75,dungeonTexSize:256,dungeonTexAnisotropy:2,maxProjectiles:16,maxEffects:16,maxFixtureLights:0,particleDensity:.5,bloomEnabled:!1,bloomStrength:0,bloomRadius:.3,bloomThreshold:1.12,bloomHalfRes:!0,maxVfxLights:0,vfxParticleScale:.5},medium:{quality:"medium",shadowsEnabled:!0,shadowMapSize:512,shadowType:Me,shadowRadius:1.8,maxDpr:1.5,msaaSamples:2,drsEnabled:!0,drsMinScale:.75,dungeonTexSize:256,dungeonTexAnisotropy:2,maxProjectiles:32,maxEffects:32,maxFixtureLights:5,particleDensity:.75,bloomEnabled:!0,bloomStrength:.38,bloomRadius:.36,bloomThreshold:1.1,bloomHalfRes:!0,maxVfxLights:2,vfxParticleScale:.8},high:{quality:"high",shadowsEnabled:!0,shadowMapSize:1024,shadowType:Me,shadowRadius:2.8,maxDpr:1.5,msaaSamples:4,drsEnabled:!0,drsMinScale:.75,dungeonTexSize:512,dungeonTexAnisotropy:4,maxProjectiles:48,maxEffects:48,maxFixtureLights:6,particleDensity:1,bloomEnabled:!0,bloomStrength:.44,bloomRadius:.4,bloomThreshold:1.08,bloomHalfRes:!1,maxVfxLights:4,vfxParticleScale:1}};function wt(l){return l==="low"||l==="medium"||l==="high"?ke[l]:ke.medium}const rt=128;function re(l,e,t){let s=Math.imul(l,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function X(l,e,t,s){const o=l*t,a=e*t,m=Math.floor(o)%t,i=Math.floor(a)%t,r=(m+1)%t,p=(i+1)%t,y=o-Math.floor(o),w=a-Math.floor(a),C=y*y*(3-2*y),P=w*w*(3-2*w),T=re(m,i,s),M=re(r,i,s),c=re(m,p,s),x=re(r,p,s);return(T+(M-T)*C)*(1-P)+(c+(x-c)*C)*P}let ve=null;function J(){if(ve)return ve;const l=rt,e=new Uint8Array(l*l*4);for(let s=0;s<l;s++){const o=s/l;for(let a=0;a<l;a++){const m=a/l,i=X(m,o,4,101),r=X(m,o,8,11),p=X(m,o,8,211),y=X(m,o,16,37),w=X(m,o,16,73),C=X(m,o,16,307),P=X(m,o,32,401),T=r*.65+w*.35,M=i*.52+p*.26+C*.14+P*.08,c=(s*l+a)*4;e[c]=Math.max(0,Math.min(255,Math.round(r*255))),e[c+1]=Math.max(0,Math.min(255,Math.round(y*255))),e[c+2]=Math.max(0,Math.min(255,Math.round(T*255))),e[c+3]=Math.max(0,Math.min(255,Math.round(M*255)))}}const t=new be(e,l,l,xe,Fe);return t.wrapS=Te,t.wrapT=Te,t.minFilter=$,t.magFilter=$,t.generateMipmaps=!1,t.colorSpace=Ae,t.name="Torchmarch.SharedTileableNoise128",t.needsUpdate=!0,ve=t,t}const ge=`
#include <project_vertex>
vec4 tmWp = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  tmWp = instanceMatrix * tmWp;
#endif
tmWp = modelMatrix * tmWp;
vTmWorldPos = tmWp.xyz;
`;function Mt(l,e){const t=new H(e.macroTintDark),s=new H(e.macroTintWarm),o=J();l.userData.dungeonFloorShaderOpts=e,l.customProgramCacheKey=()=>`torchmarch_dungeon_floor_v2_${e.theme}`,l.onBeforeCompile=a=>{a.uniforms.uTmDarkTint={value:t},a.uniforms.uTmWarmTint={value:s},a.uniforms.uTmWetStrength={value:e.wetnessStrength},a.uniforms.uTmMinWetRough={value:e.minWetRoughness},a.uniforms.uTmNoiseTex={value:o},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTmWorldPos;`).replace("#include <project_vertex>",ge),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uTmDarkTint;
        uniform vec3 uTmWarmTint;
        uniform float uTmWetStrength;
        uniform float uTmMinWetRough;
        uniform sampler2D uTmNoiseTex;
        varying vec3 vTmWorldPos;`).replace("#include <color_fragment>",`#include <color_fragment>
        float tmMacro = texture2D(uTmNoiseTex, vTmWorldPos.xz * 0.0425).b;
        float tmDetail = texture2D(uTmNoiseTex, vTmWorldPos.xz * 0.14375).r;
        float tmWetNoise = texture2D(uTmNoiseTex, vTmWorldPos.xz * 0.0525 + vec2(0.37, -0.23)).b;
        float tmWetMask = smoothstep(0.56, 0.78, tmWetNoise) * uTmWetStrength;
        float tmDarkMix = smoothstep(0.28, 0.78, tmMacro) * 0.48;
        float tmWarmMix = smoothstep(0.52, 0.88, tmDetail) * 0.22;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * uTmDarkTint, tmDarkMix);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * uTmWarmTint, tmWarmMix);
        diffuseColor.rgb *= (0.92 + tmDetail * 0.16);
        diffuseColor.rgb *= (1.0 - tmWetMask * 0.16);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, uTmMinWetRough, tmWetMask);`)},l.needsUpdate=!0}function Tt(l,e){const t=new H(e.abyssColor),s=J();l.userData.dungeonWallShaderOpts=e,l.customProgramCacheKey=()=>`torchmarch_dungeon_wall_v2_${e.cacheTag}`,l.onBeforeCompile=o=>{o.uniforms.uTmAbyssColor={value:t},o.uniforms.uTmFadeStartY={value:e.fadeStartY},o.uniforms.uTmFadeEndY={value:e.fadeEndY},o.uniforms.uTmNoiseAmp={value:e.noiseAmp},o.uniforms.uTmBaseAoH={value:e.baseAoHeight},o.uniforms.uTmNoiseTex={value:s},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTmWorldPos;`).replace("#include <project_vertex>",ge),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec3 uTmAbyssColor;
        uniform float uTmFadeStartY;
        uniform float uTmFadeEndY;
        uniform float uTmNoiseAmp;
        uniform float uTmBaseAoH;
        uniform sampler2D uTmNoiseTex;
        varying vec3 vTmWorldPos;`).replace("#include <color_fragment>",`#include <color_fragment>
        float tmWallWeather = texture2D(uTmNoiseTex, (vTmWorldPos.xz * 0.48 + vec2(vTmWorldPos.y * 0.35)) * 0.125).r;
        float tmBaseAo = mix(0.68, 1.0, smoothstep(0.0, uTmBaseAoH, max(0.0, vTmWorldPos.y)));
        diffuseColor.rgb *= (0.90 + tmWallWeather * 0.20) * tmBaseAo;`).replace("#include <dithering_fragment>",`float tmYNoise = (texture2D(uTmNoiseTex, vTmWorldPos.xz * 0.084375).g - 0.5) * uTmNoiseAmp;
        float tmAbyssFade = smoothstep(uTmFadeStartY, uTmFadeEndY, vTmWorldPos.y + tmYNoise);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uTmAbyssColor, tmAbyssFade);
        #include <dithering_fragment>`)},l.needsUpdate=!0}function St(l,e={}){const t=new H(e.deepColor??"#040608"),s=new H(e.shallowColor??"#0d1215"),o=new H(e.rimColor??"#16120e"),a={value:0},m=J();return l.envMapIntensity=.28,l.userData.dungeonPuddleShader=!0,l.customProgramCacheKey=()=>"torchmarch_dungeon_puddle_v4",l.onBeforeCompile=i=>{i.uniforms.uTmTime=a,i.uniforms.uTmDeepCol={value:t},i.uniforms.uTmShallowCol={value:s},i.uniforms.uTmRimCol={value:o},i.uniforms.uTmNoiseTex={value:m},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vTmWorldPos;
        varying vec2 vTmPuddleUv;`).replace("#include <project_vertex>",`${ge}
        vTmPuddleUv = uv;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTmTime;
        uniform vec3 uTmDeepCol;
        uniform vec3 uTmShallowCol;
        uniform vec3 uTmRimCol;
        uniform sampler2D uTmNoiseTex;
        varying vec3 vTmWorldPos;
        varying vec2 vTmPuddleUv;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec2 tmCentered = (vTmPuddleUv - 0.5) * 2.0;
        // Organic two-lobe subterranean pool SDF inside a single mesh (zero overlap seams)
        float tmLobeA = length((tmCentered - vec2(-0.10, -0.06)) * vec2(1.05, 1.24));
        float tmLobeB = length((tmCentered - vec2(0.28, 0.16)) * vec2(1.55, 1.72));
        float tmSmoothMin = min(tmLobeA, tmLobeB) - 0.08 * max(0.0, 1.0 - abs(tmLobeA - tmLobeB) * 3.5);
        float tmShapeNoise = texture2D(uTmNoiseTex, vTmWorldPos.xz * 0.30 + vec2(0.19, -0.11)).b;
        float tmDist = tmSmoothMin + (tmShapeNoise - 0.5) * 0.30;
        float tmWetRimAlpha = 1.0 - smoothstep(0.56, 0.96, tmDist);
        if (tmWetRimAlpha < 0.015) discard;
        float tmWaterMask = 1.0 - smoothstep(0.38, 0.60, tmDist);
        float tmDepthMask = 1.0 - smoothstep(0.04, 0.46, tmDist);
        // Subtle recessed bank undercut shadow so the pool sits carved into the wet stone
        float tmBankBand = smoothstep(0.32, 0.54, tmDist) * (1.0 - smoothstep(0.54, 0.76, tmDist));
        float tmLipAo = 1.0 - tmBankBand * 0.40;
        float tmPhA = vTmWorldPos.x * 11.0 + vTmWorldPos.z * 7.2 + uTmTime * 1.35;
        float tmPhB = vTmWorldPos.z * 12.5 - vTmWorldPos.x * 5.8 - uTmTime * 1.1;
        float tmRippleA = sin(tmPhA);
        float tmRippleB = cos(tmPhB);
        float tmRipple = (tmRippleA * tmRippleB) * 0.5 + 0.5;
        float tmRipDx = cos(tmPhA) * 0.65 + sin(tmPhB) * 0.45;
        float tmRipDz = cos(tmPhA) * 0.42 - sin(tmPhB) * 0.72;
        vec3 tmPoolRgb = mix(uTmShallowCol, uTmDeepCol, tmDepthMask);
        tmPoolRgb += vec3(0.010, 0.012, 0.014) * tmRipple * tmWaterMask * (0.4 + 0.6 * (1.0 - tmDepthMask));
        diffuseColor.rgb = mix(uTmRimCol, tmPoolRgb, tmWaterMask) * tmLipAo;
        diffuseColor.a *= mix(tmWetRimAlpha * 0.60, 0.90, tmWaterMask);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float tmWaterRough = mix(0.18, 0.10, tmDepthMask) + (tmRipple - 0.5) * 0.03;
        roughnessFactor = mix(0.72, tmWaterRough, tmWaterMask);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor = mix(0.02, 0.10, tmWaterMask);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 tmRippleWorldN = normalize(vec3(tmRipDx * 0.095 * tmWaterMask, 1.0, tmRipDz * 0.095 * tmWaterMask));
        vec3 tmRippleViewN = normalize((viewMatrix * vec4(tmRippleWorldN, 0.0)).xyz);
        normal = normalize(mix(normal, tmRippleViewN, tmWaterMask * 0.62));`)},l.needsUpdate=!0,{uTime:a}}function Ct(){if(typeof document>"u"){const o=new be(new Uint8Array([255,255,255,255]),1,1);return o.needsUpdate=!0,o}const l=64,e=document.createElement("canvas");e.width=l,e.height=l;const t=e.getContext("2d");if(t){const o=l*.5,a=t.createRadialGradient(o,o,0,o,o,o);a.addColorStop(0,"rgba(255, 255, 255, 1.0)"),a.addColorStop(.32,"rgba(255, 255, 255, 0.78)"),a.addColorStop(.7,"rgba(255, 255, 255, 0.22)"),a.addColorStop(1,"rgba(255, 255, 255, 0.0)"),t.fillStyle=a,t.fillRect(0,0,l,l)}const s=new Re(e);return s.colorSpace=Ne,s.needsUpdate=!0,s}function Et(l,e){const t=J(),s=!!(e?.splatTex&&e?.envTex&&e?.biomeAlbedoArray&&e?.biomeNormalHeightArray);l.userData.overworldTerrainShader=!0,l.customProgramCacheKey=()=>s?"torchmarch_overworld_terrain_v3_pbr":"torchmarch_overworld_terrain_v2",l.onBeforeCompile=o=>{if(o.uniforms.uOwNoiseTex={value:t},o.uniforms.uOwTime={value:0},l.userData.owTimeUniform=o.uniforms.uOwTime,s&&e&&(o.uniforms.uOwSplatTex={value:e.splatTex},o.uniforms.uOwEnvTex={value:e.envTex},o.uniforms.uOwBiomeAlbedoArray={value:e.biomeAlbedoArray},o.uniforms.uOwBiomeNormalHeightArray={value:e.biomeNormalHeightArray},o.uniforms.uOwTerrainHalf={value:e.terrainHalf??176}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vOwWorldPos;
        varying vec3 vOwWorldNormal;`).replace("#include <project_vertex>",`#include <project_vertex>
        vOwWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vOwWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),!s){o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
          uniform sampler2D uOwNoiseTex;
          varying vec3 vOwWorldPos;
          varying vec3 vOwWorldNormal;`).replace("#include <color_fragment>",`#include <color_fragment>
          vec2 owXZ = vOwWorldPos.xz;
          float owMacro = texture2D(uOwNoiseTex, owXZ * 0.02125).a;
          float owBrush = texture2D(uOwNoiseTex, owXZ * 0.0525 + vec2(owMacro * 0.175, -owMacro * 0.1375)).b;
          float owMicro = texture2D(uOwNoiseTex, owXZ * 0.103125).g;
          float owSteep = clamp(1.0 - vOwWorldNormal.y, 0.0, 1.0);
          float owStrata = 0.5 + 0.5 * sin(vOwWorldPos.y * 2.4 + owMacro * 3.8);

          vec3 owCoolTint = vec3(0.84, 0.88, 0.94);
          vec3 owWarmTint = vec3(1.06, 1.01, 0.92);
          diffuseColor.rgb *= mix(owCoolTint, owWarmTint, smoothstep(0.24, 0.78, owMacro));
          diffuseColor.rgb *= (0.91 + owBrush * 0.16) * (0.96 + owMicro * 0.08);

          float owCliffMask = smoothstep(0.16, 0.42, owSteep);
          diffuseColor.rgb *= mix(1.0, 0.82 + owStrata * 0.24, owCliffMask);

          float owShoreDamp = 1.0 - smoothstep(-0.05, 0.72, vOwWorldPos.y);
          diffuseColor.rgb *= (1.0 - owShoreDamp * 0.18);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          roughnessFactor = clamp(roughnessFactor + (owBrush - 0.5) * 0.14 - owShoreDamp * 0.26, 0.42, 0.96);`);return}o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uOwNoiseTex;
        uniform float uOwTime;
        uniform sampler2D uOwSplatTex;
        uniform sampler2D uOwEnvTex;
        uniform highp sampler2DArray uOwBiomeAlbedoArray;
        uniform highp sampler2DArray uOwBiomeNormalHeightArray;
        uniform float uOwTerrainHalf;
        varying vec3 vOwWorldPos;
        varying vec3 vOwWorldNormal;`).replace("#include <color_fragment>",`#include <color_fragment>
        vec2 owXZ = vOwWorldPos.xz;
        vec2 owMapUv = clamp(owXZ / (2.0 * uOwTerrainHalf) + 0.5, 0.001, 0.999);
        vec4 owSplat = texture2D(uOwSplatTex, owMapUv);
        vec4 owEnv = texture2D(uOwEnvTex, owMapUv);
        float owMacro = texture2D(uOwNoiseTex, owXZ * 0.02125).a;
        float owBrush = texture2D(uOwNoiseTex, owXZ * 0.0525 + vec2(owMacro * 0.175, -owMacro * 0.1375)).b;
        float owSteep = clamp(1.0 - vOwWorldNormal.y, 0.0, 1.0);
        float owCliffMask = smoothstep(0.15, 0.38, owSteep);
        float owSpring = owEnv.a;

        // World-space UV for meadow/moss/snow + triplanar cliff rock to prevent mountain stretching
        vec2 owTileUv = owXZ * 0.34;
        vec4 owAlb0 = texture(uOwBiomeAlbedoArray, vec3(owTileUv, 0.0));
        vec4 owNh0 = texture(uOwBiomeNormalHeightArray, vec3(owTileUv, 0.0));

        vec4 owAlb1 = texture(uOwBiomeAlbedoArray, vec3(owTileUv * 1.15, 1.0));
        vec4 owNh1 = texture(uOwBiomeNormalHeightArray, vec3(owTileUv * 1.15, 1.0));

        // Triplanar rock projection on steep cliffs
        vec3 owTriW = abs(vOwWorldNormal);
        owTriW = max(owTriW - 0.18, 0.0);
        owTriW /= max(0.001, owTriW.x + owTriW.y + owTriW.z);
        vec2 owRockUv = owXZ * 0.24;
        vec4 owAlb2 = texture(uOwBiomeAlbedoArray, vec3(owRockUv, 2.0)) * owTriW.y
                    + texture(uOwBiomeAlbedoArray, vec3(vOwWorldPos.zy * 0.24, 2.0)) * owTriW.x
                    + texture(uOwBiomeAlbedoArray, vec3(vOwWorldPos.xy * 0.24, 2.0)) * owTriW.z;
        vec4 owNh2 = texture(uOwBiomeNormalHeightArray, vec3(owRockUv, 2.0)) * owTriW.y
                   + texture(uOwBiomeNormalHeightArray, vec3(vOwWorldPos.zy * 0.24, 2.0)) * owTriW.x
                   + texture(uOwBiomeNormalHeightArray, vec3(vOwWorldPos.xy * 0.24, 2.0)) * owTriW.z;

        vec4 owAlb3 = texture(uOwBiomeAlbedoArray, vec3(owXZ * 0.28, 3.0));
        vec4 owNh3 = texture(uOwBiomeNormalHeightArray, vec3(owXZ * 0.28, 3.0));

        // Height-based splat weights across the 4 biome materials
        float owBaseSnow = (1.0 - owSpring) * (1.0 - owCliffMask * 0.85) * smoothstep(0.32, 0.85, vOwWorldPos.y);
        float owAlpineSnow = smoothstep(10.8, 14.5, vOwWorldPos.y) * (1.0 - owCliffMask * 0.55);
        float owSnowW = clamp(max(owBaseSnow, owAlpineSnow), 0.0, 1.0);

        float owMossMask = clamp(owSplat.r * 1.32 + owSplat.g * 0.50, 0.0, 1.0) * (0.36 + 0.64 * owSpring) * (1.0 - owCliffMask * 0.78);
        float owMeadowW = max(0.04, (1.0 - owSnowW) * (1.0 - owCliffMask) * (1.0 - owMossMask * 0.75));
        float owRockW = owCliffMask;

        float h0 = owNh0.a + owMeadowW * 1.15;
        float h1 = owNh1.a + owMossMask * 1.38;
        float h2 = owNh2.a + owRockW * 1.42;
        float h3 = owNh3.a + owSnowW * 1.46;
        float hMax = max(max(h0, h1), max(h2, h3)) - 0.24;

        float b0 = max(h0 - hMax, 0.0);
        float b1 = max(h1 - hMax, 0.0);
        float b2 = max(h2 - hMax, 0.0);
        float b3 = max(h3 - hMax, 0.0);
        float bSum = max(0.0001, b0 + b1 + b2 + b3);
        b0 /= bSum;
        b1 /= bSum;
        b2 /= bSum;
        b3 /= bSum;

        vec3 owPbrAlbedo = owAlb0.rgb * b0 + owAlb1.rgb * b1 + owAlb2.rgb * b2 + owAlb3.rgb * b3;
        vec3 owDetailN = (owNh0.xyz * 2.0 - 1.0) * b0
                       + (owNh1.xyz * 2.0 - 1.0) * b1
                       + (owNh2.xyz * 2.0 - 1.0) * b2
                       + (owNh3.xyz * 2.0 - 1.0) * b3;

        // Modulate vertex color with neutral-warm PBR surface detail so Map View & biome tones harmonize
        vec3 owNormAlbedo = mix(vec3(1.0), owPbrAlbedo * 1.18, 0.72);
        diffuseColor.rgb *= owNormAlbedo;

        // Rich velvety moss tint around trees/boulders + warm fallen conifer needle duff
        vec3 owMossRich = vec3(0.17, 0.35, 0.11);
        vec3 owDuffWarm = vec3(0.30, 0.19, 0.10);
        float owMossCover = smoothstep(0.10, 0.64, owSplat.r) * (0.38 + 0.62 * owSpring) * (1.0 - owCliffMask);
        float owDuffCover = smoothstep(0.14, 0.78, owSplat.g) * (0.28 + 0.72 * owSpring) * (1.0 - owMossCover * 0.58) * (1.0 - owCliffMask);
        diffuseColor.rgb = mix(diffuseColor.rgb, owMossRich * (0.80 + owAlb1.rgb * 0.58), owMossCover * 0.72);
        diffuseColor.rgb = mix(diffuseColor.rgb, owDuffWarm * (0.84 + owAlb1.rgb * 0.46), owDuffCover * 0.46);

        // Soft damp earth road shoulder & riverbank pebble blend
        float owShoulder = smoothstep(0.10, 0.75, owSplat.b) * (1.0 - owCliffMask * 0.7);
        vec3 owSoilTint = mix(vec3(0.48, 0.46, 0.44), vec3(0.42, 0.32, 0.21), owSpring);
        diffuseColor.rgb = mix(diffuseColor.rgb, owSoilTint * (0.85 + owBrush * 0.30), owShoulder * 0.42);

        // Painterly macro warm/cool variation + baked tree-root/valley AO + shore dampness
        vec3 owCoolTint = vec3(0.89, 0.92, 0.97);
        vec3 owWarmTint = vec3(1.06, 1.01, 0.94);
        diffuseColor.rgb *= mix(owCoolTint, owWarmTint, smoothstep(0.22, 0.78, owMacro));
        diffuseColor.rgb *= mix(0.68, 1.04, owSplat.a);
        float owShoreDamp = 1.0 - smoothstep(-0.05, 0.72, vOwWorldPos.y);
        diffuseColor.rgb *= (1.0 - owShoreDamp * 0.22);

        // Subtle wind-driven powdery sheen & crisp micro-crystal glint on winter snowpack
        if (b3 > 0.06 && owSpring < 0.88) {
          float owDriftBand = texture2D(uOwNoiseTex, owXZ * 0.042 - vec2(0.092, -0.039) * uOwTime).r;
          float owSparkleTex = texture2D(uOwNoiseTex, owXZ * 0.36 - vec2(0.045, -0.019) * uOwTime).g;
          float owGlint = smoothstep(0.84, 0.99, owSparkleTex) * 0.042;
          float owSheen = smoothstep(0.45, 0.88, owDriftBand) * 0.028;
          diffuseColor.rgb += vec3(0.88, 0.94, 1.0) * (owSheen + owGlint) * b3 * (1.0 - owSpring * 0.8);
        }`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        // World-space tangent normal perturbation (fade subtle micro-detail when zoomed far out in Map View)
        vec3 owTangentU = normalize(cross(vec3(0.0, 0.0, 1.0), vOwWorldNormal) + vec3(0.001, 0.0, 0.0));
        vec3 owTangentV = normalize(cross(vOwWorldNormal, owTangentU));
        vec3 owPerturbWorld = normalize(owTangentU * (owDetailN.x * 0.55) + owTangentV * (owDetailN.y * 0.55) + vOwWorldNormal);
        vec3 owPerturbView = normalize((viewMatrix * vec4(owPerturbWorld, 0.0)).xyz);
        normal = normalize(mix(normal, owPerturbView, 0.45));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float owTargetRough = 0.85 * b0 + 0.78 * b1 + 0.92 * b2 + 0.62 * b3;
        roughnessFactor = clamp(owTargetRough + (owBrush - 0.5) * 0.12 - owShoreDamp * 0.28 - owShoulder * 0.08, 0.38, 0.96);`)},l.needsUpdate=!0}const ye=new Z(.76,.44,-.47).normalize();function Bt(){const l=J();return new j({vertexColors:!0,transparent:!1,depthWrite:!0,side:ce,uniforms:{uTime:{value:0},uRejuvenation:{value:1},uSunDir:{value:ye.clone()},uNoiseTex:{value:l}},vertexShader:`
      attribute float aShoreDepth;

      uniform float uTime;

      varying vec3 vColor;
      varying vec3 vWorldPos;
      varying float vShoreDepth;
      varying float vSwell;

      void main() {
        vColor = color;
        vShoreDepth = aShoreDepth;

        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        float swellMask = smoothstep(0.05, 0.95, aShoreDepth);
        float w1 = sin(worldPos.x * 0.13 + uTime * 1.15 + worldPos.z * 0.05);
        float w2 = cos(worldPos.z * 0.11 - uTime * 0.88 - worldPos.x * 0.04);
        float w3 = sin((worldPos.x - worldPos.z) * 0.21 + uTime * 1.65) * 0.45;
        float swell = (w1 * 0.5 + w2 * 0.5 + w3 * 0.35) * 0.11 * swellMask;

        worldPos.y += swell;
        vWorldPos = worldPos.xyz;
        vSwell = swell;

        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uRejuvenation;
      uniform vec3 uSunDir;
      uniform sampler2D uNoiseTex;

      varying vec3 vColor;
      varying vec3 vWorldPos;
      varying float vShoreDepth;
      varying float vSwell;

      void main() {
        vec2 p = vWorldPos.xz;
        float t = uTime;
        float rejuv = clamp(uRejuvenation, 0.0, 1.0);

        // Non-grid-aligned directional multi-octave swells for silky smooth open ocean
        float d1 = dot(p, vec2(0.86, 0.51));
        float d2 = dot(p, vec2(-0.62, 0.78));
        float d3 = dot(p, vec2(0.28, -0.96));
        float d4 = dot(p, vec2(-0.91, -0.41));

        float wA = sin(d1 * 0.22 + t * 1.05);
        float wB = cos(d2 * 0.27 - t * 0.92);
        float wC = sin(d3 * 0.43 + t * 1.48);
        float wD = cos(d4 * 0.58 - t * 1.32);
        float swellBand = 0.5 + 0.5 * (wA * 0.38 + wB * 0.34 + wC * 0.18 + wD * 0.10);

        // Painterly organic surface mottling via pre-baked 128×128 tileable noise taps
        float cloudDapple = texture2D(uNoiseTex, (p * 0.045 + vec2(-t * 0.08, t * 0.05)) * 0.125).r;
        float fineRipple = texture2D(uNoiseTex, (p * 0.24 + vec2(t * 0.26, -t * 0.19)) * 0.0625).g;

        // Smooth continuous wave normal from 4 rotated directional wave trains
        float nx =
          cos(d1 * 0.22 + t * 1.05) * 0.095 +
          sin(d2 * 0.27 - t * 0.92) * 0.065 +
          cos(d3 * 0.43 + t * 1.48) * 0.032 +
          sin(d4 * 0.58 - t * 1.32) * 0.025;
        float nz =
          cos(d1 * 0.22 + t * 1.05) * 0.055 -
          sin(d2 * 0.27 - t * 0.92) * 0.082 -
          cos(d3 * 0.43 + t * 1.48) * 0.055 +
          sin(d4 * 0.58 - t * 1.32) * 0.022;
        vec3 n = normalize(vec3(nx, 1.0, nz));

        // Painted dark-fantasy ocean depth: brooding frigid slate-navy vs rich coastal emerald-navy
        vec3 winterTint = vec3(0.68, 0.78, 0.88);
        vec3 springTint = vec3(0.88, 0.94, 0.96);
        vec3 col = vColor * mix(winterTint, springTint, rejuv);
        col *= (0.90 + swellBand * 0.14) * (0.92 + cloudDapple * 0.14);

        // Soft shallow-shelf caustic filigree
        float shallowMask = 1.0 - smoothstep(0.15, 2.6, vShoreDepth);
        vec3 causticCol = mix(vec3(0.50, 0.72, 0.84), vec3(0.38, 0.68, 0.76), rejuv);
        col = mix(col, causticCol, shallowMask * fineRipple * 0.20);

        // Organic animated shoreline foam crests hugging the smooth coastline
        float coastBand = 1.0 - smoothstep(0.0, 1.05, max(0.0, vShoreDepth));
        float waveLap = sin(vShoreDepth * 11.5 - t * 2.0 + fineRipple * 2.6);
        float foamCrest = smoothstep(0.46, 0.88, waveLap) * coastBand;
        float innerEdgeFoam = (1.0 - smoothstep(0.0, 0.26, max(0.0, vShoreDepth))) * 0.46;
        float foam = clamp(foamCrest * 0.48 + innerEdgeFoam, 0.0, 0.72);
        col = mix(col, mix(vec3(0.76, 0.84, 0.90), vec3(0.84, 0.89, 0.90), rejuv), foam);

        // Atmospheric Fresnel sky reflection + warm golden-hour specular glints
        vec3 sunDir = normalize(uSunDir);
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 halfVec = normalize(sunDir + viewDir);
        float ndl = clamp(dot(n, sunDir) * 0.50 + 0.58, 0.36, 1.12);
        float fresnel = pow(1.0 - clamp(dot(n, viewDir), 0.0, 1.0), 3.0);
        vec3 skyRefl = mix(vec3(0.12, 0.22, 0.35), vec3(0.32, 0.50, 0.64), rejuv);
        float spec = pow(max(dot(n, halfVec), 0.0), 48.0);
        float glint = smoothstep(0.28, 0.74, spec) * (0.28 + 0.50 * rejuv);

        col = mix(col * mix(0.62, 1.0, rejuv) * ndl, skyRefl, fresnel * 0.28);
        col += mix(vec3(0.65, 0.82, 0.96), vec3(1.0, 0.91, 0.72), rejuv) * glint;
        col += vec3(0.03, 0.05, 0.08) * clamp(vSwell * 5.0, 0.0, 1.0);

        // Soft outer horizon fade into deep twilight ocean backdrop
        float radial = length(p);
        float horizonFade = smoothstep(230.0, 355.0, radial);
        vec3 horizonCol = mix(vec3(0.04, 0.09, 0.17), vec3(0.05, 0.16, 0.30), rejuv);
        col = mix(col, horizonCol, horizonFade * 0.80);

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function kt(){const l=new j({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{uTime:{value:0},uRejuvenation:{value:1},uSunDir:{value:ye.clone()}},vertexShader:`
      uniform float uTime;

      varying vec3 vColor;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying vec2 vFlowUv;

      void main() {
        vColor = color;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vFlowUv = uv;

        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        float centerMask = 1.0 - smoothstep(0.25, 0.5, abs(uv.x - 0.5));
        float rippleY = sin(uv.y * 2.6 - uTime * 4.0 + uv.x * 5.0) * 0.012 * centerMask;
        worldPos.y += rippleY;
        vWorldPos = worldPos.xyz;

        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uRejuvenation;
      uniform vec3 uSunDir;

      varying vec3 vColor;
      varying vec3 vNormal;
      varying vec3 vWorldPos;
      varying vec2 vFlowUv;

      void main() {
        float t = uTime;
        float rejuv = clamp(uRejuvenation, 0.0, 1.0);
        float acrossCenter = abs(vFlowUv.x - 0.5) * 2.0; // 0 at center, 1 at bank

        // Downstream animated braided flow ribbons
        float meander = sin(vFlowUv.y * 0.45 - t * 0.9) * 0.22;
        float flowA = sin(vFlowUv.y * 2.1 - t * 2.9 + (vFlowUv.x + meander) * 7.5);
        float flowB = cos(vFlowUv.y * 3.7 - t * 4.2 - vFlowUv.x * 6.0);
        float streamBands = smoothstep(0.25, 0.92, 0.5 + 0.5 * (flowA * 0.65 + flowB * 0.35));
        float centerFlow = streamBands * (1.0 - smoothstep(0.58, 0.96, acrossCenter));

        // Bank foam aeration & sparkle
        float bankBand = smoothstep(0.68, 0.95, acrossCenter);
        float bankBubbles = smoothstep(0.15, 0.85, 0.5 + 0.5 * sin(vFlowUv.y * 4.8 - t * 3.1 + acrossCenter * 8.0));
        float bankFoam = bankBand * bankBubbles * 0.52;

        // Faceted diffuse + stylized water specular sparkle
        vec3 n = normalize(vNormal);
        vec3 sunDir = normalize(uSunDir);
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        vec3 halfVec = normalize(sunDir + viewDir);
        float ndl = clamp(dot(n, sunDir) * 0.45 + 0.68, 0.48, 1.18);
        float sparklePhase = 0.5 + 0.5 * sin(vFlowUv.y * 7.2 - t * 5.6 + vFlowUv.x * 13.0);
        float spec = pow(max(dot(n, halfVec), 0.0), 28.0) * (0.45 + 0.55 * sparklePhase);

        vec3 col = vColor * mix(0.74, 1.00, rejuv) * ndl;
        // Painted flowing streaks vs icy winter crystalline glints
        vec3 streakCol = mix(vec3(0.82, 0.91, 0.96), vec3(0.84, 0.93, 0.95), rejuv);
        col = mix(col, streakCol, centerFlow * mix(0.16, 0.26, rejuv));
        col = mix(col, vec3(0.87, 0.92, 0.94), bankFoam);
        col += mix(vec3(0.72, 0.86, 0.96), vec3(0.96, 0.93, 0.82), rejuv) * spec * (0.24 + 0.36 * rejuv);

        // Soft feathered bank alpha so river blends organically into terrain embankments
        float edgeAlpha = 1.0 - smoothstep(0.84, 1.0, acrossCenter);
        gl_FragColor = vec4(col, 0.94 * clamp(edgeAlpha + 0.16, 0.0, 1.0));
      }
    `});return l.flatShading=!1,l}function Dt(){return new j({side:He,depthWrite:!1,depthTest:!0,fog:!1,uniforms:{uTime:{value:0},uRejuvenation:{value:1},uSunDir:{value:ye.clone()},uMapMode:{value:0}},vertexShader:`
      varying vec3 vLocalDir;

      void main() {
        vLocalDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uRejuvenation;
      uniform vec3 uSunDir;
      uniform float uMapMode;

      varying vec3 vLocalDir;

      void main() {
        vec3 dir = normalize(vLocalDir);
        float elev = clamp(dir.y, -0.25, 1.0);
        float h01 = smoothstep(-0.08, 0.68, elev);
        float rejuv = clamp(uRejuvenation, 0.0, 1.0);

        // Winter indigo-slate sky vs liberated warm alpine azure sky
        vec3 blizZenith = vec3(0.04, 0.09, 0.19);
        vec3 blizHorizon = vec3(0.11, 0.22, 0.36);
        vec3 springZenith = vec3(0.11, 0.34, 0.64);
        vec3 springHorizon = vec3(0.64, 0.84, 0.96);

        vec3 skyZenith = mix(blizZenith, springZenith, rejuv);
        vec3 skyHorizon = mix(blizHorizon, springHorizon, rejuv);
        vec3 skyCol = mix(skyHorizon, skyZenith, pow(h01, 0.72));

        // Subtle warm golden-hour rim glow along sun horizon
        vec3 sunDir = normalize(uSunDir);
        float sunDot = max(dot(dir, sunDir), 0.0);
        float sunHalo = pow(sunDot, 10.0) * (0.14 + 0.34 * rejuv);
        float sunDisc = smoothstep(0.9965, 0.9992, sunDot) * (0.28 + 0.72 * rejuv);
        vec3 sunWarm = mix(vec3(0.75, 0.88, 1.0), vec3(1.0, 0.91, 0.70), rejuv);
        skyCol += sunWarm * (sunHalo + sunDisc);

        // Subtle drifting winter aurora ribbons high above frozen regions
        float auroraMask = (1.0 - rejuv) * (1.0 - uMapMode) * smoothstep(0.10, 0.35, elev) * (1.0 - smoothstep(0.55, 0.88, elev));
        if (auroraMask > 0.005) {
          float az = atan(dir.z, dir.x);
          float ribbonA = sin(az * 3.5 + uTime * 0.24 + sin(az * 2.0 - uTime * 0.14) * 1.4);
          float ribbonB = cos(az * 5.0 - uTime * 0.19 + elev * 7.0);
          float band = smoothstep(0.35, 0.95, 0.5 + 0.5 * (ribbonA * 0.6 + ribbonB * 0.4));
          vec3 auroraCol = mix(vec3(0.14, 0.86, 0.66), vec3(0.36, 0.58, 0.98), 0.5 + 0.5 * sin(az * 2.0 + uTime * 0.15));
          skyCol += auroraCol * band * auroraMask * 0.34;
        }

        // Below-horizon seamless ocean-depth skirt
        float lowerMix = smoothstep(0.02, -0.18, elev);
        vec3 oceanSkirt = mix(vec3(0.04, 0.09, 0.16), vec3(0.05, 0.19, 0.35), rejuv);
        skyCol = mix(skyCol, oceanSkirt, lowerMix);

        // Keep strategic MapTab crisp and deep-ocean framed
        vec3 mapBackdrop = mix(vec3(0.05, 0.19, 0.35), vec3(0.07, 0.24, 0.42), h01);
        vec3 finalCol = mix(skyCol, mapBackdrop, clamp(uMapMode * 0.75, 0.0, 1.0));

        gl_FragColor = vec4(finalCol, 1.0);
      }
    `})}function Pt(){const l=J();return new j({transparent:!0,depthWrite:!1,side:ce,uniforms:{uTime:{value:0},uRejuvenation:{value:1},uOpacity:{value:.17},uNoiseTex:{value:l}},vertexShader:`
      varying vec3 vWorldPos;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uRejuvenation;
      uniform float uOpacity;
      uniform sampler2D uNoiseTex;

      varying vec3 vWorldPos;

      void main() {
        vec2 p = vWorldPos.xz;
        float rejuv = clamp(uRejuvenation, 0.0, 1.0);
        // Gentle northeast-to-southwest cloud drift across continent (2 fast 4-octave FBM taps)
        vec2 drift = vec2(-uTime * 1.45, uTime * 0.72);
        float n1 = texture2D(uNoiseTex, (p + drift) * 0.006).a;
        float n2 = texture2D(uNoiseTex, (p * 1.45 - drift * 0.55) * 0.008 + vec2(0.31, 0.17)).a;
        float cloudField = n1 * 0.68 + n2 * 0.32;

        // Soft stylized cloud shadow islands (slightly denser in winter storms)
        float lowEdge = mix(0.46, 0.54, rejuv);
        float highEdge = mix(0.72, 0.78, rejuv);
        float cloudMask = smoothstep(lowEdge, highEdge, cloudField);

        // Smooth circular perimeter fade over outer ocean so canopy edges are invisible
        float radialFade = 1.0 - smoothstep(148.0, 188.0, length(p));
        float alpha = cloudMask * radialFade * uOpacity;
        if (alpha < 0.004) discard;

        vec3 shadowTint = mix(vec3(0.04, 0.08, 0.16), vec3(0.07, 0.14, 0.24), rejuv);
        gl_FragColor = vec4(shadowTint, alpha);
      }
    `})}const De=[[0,0],[0,-20],[-42,-10],[42,-10],[0,22],[-44,16],[44,16],[0,-40],[-42,-30],[42,-30],[-72,-16],[72,-16],[0,-60],[-46,-50],[46,-50],[-74,-36],[74,-36],[0,-80],[-96,-24],[96,-24],[-76,12],[76,12],[-48,-68],[48,-68]];class Rt{host;overlayRoot;popupsLayer;barsLayer;overworldLayer;speechBubbleLayer;speechBubbleEl;speechSpeakerEl;speechTextEl;speechTailEl;lastSpeechBubbleId=null;cachedSpeechW=180;cachedSpeechH=48;speechDisplay="none";speechOpacity="";speechTransform="";speechTailTransform="";minimapBox;minimapInner;minimapCanvas;bossBanner;bossTierEl;bossNameEl;bossEnragedEl;bossHpTextEl;bossHpTrailEl;bossHpFillEl;bossCastRowEl;bossCastNameEl;bossCastTimeEl;bossCastFillEl;bossIntroCard;bossIntroSubtitleEl;bossIntroNameEl;bossBannerDisplay="none";bossTierText="";bossNameText="";bossEnragedDisplay="none";bossHpText="";bossHpFillTransform="";bossHpTrailTransform="";bossCastRowDisplay="none";bossCastNameText="";bossCastTimeText="";bossCastFillTransform="";bossCastFillBg="";bossIntroDisplay="none";bossIntroOpacity="";bossIntroTransform="";lastBossIntroDungeonKey="";announcedBossIds=new Set;bossIntroState=null;bossHpTrail=null;entityHpTrails=new Map;bossCastLinger=null;lastBossWindup=null;popupPool=[];activePopups=[];barPool=[];overworldLabelPool=[];minimapRooms=[];minimapMarkers=[];minimapHeroes=[];minimapStairs;minimapDisplay="none";minimapCompact=null;lastMinimapDungeonId="";lastMinimapFloor=-1;lastMinimapCompact=!1;lastMinimapRevCount=-1;lastMinimapRoomsHash=-1;lastMinimapClosedDoors=-1;lastMinimapUnlooted=-1;hasMinimapLayout=!1;lastDungeonAvoidRects=[];tmpVec=new Z;scratchSeenTrailKeys=new Set;scratchPlacedBarBoxes=[];scratchPlacedPopupBoxes=[];scratchPlacedOverworldBoxes=[];tmpClampX=0;tmpClampY=0;constructor(e){this.host=e,window.getComputedStyle(e).position==="static"&&(e.style.position="relative"),this.overlayRoot=document.createElement("div"),this.overlayRoot.className="three-hud-overlay",this.barsLayer=document.createElement("div"),this.barsLayer.className="three-hud-layer",this.overworldLayer=document.createElement("div"),this.overworldLayer.className="three-hud-layer",this.popupsLayer=document.createElement("div"),this.popupsLayer.className="three-hud-layer",this.minimapBox=document.createElement("div"),this.minimapBox.className="three-minimap",this.minimapBox.style.display="none",this.minimapInner=document.createElement("div"),this.minimapInner.className="three-minimap-inner",this.minimapBox.appendChild(this.minimapInner),this.minimapCanvas=document.createElement("canvas"),this.minimapCanvas.className="three-minimap-canvas",this.minimapInner.appendChild(this.minimapCanvas),this.minimapStairs=document.createElement("div"),this.minimapStairs.className="three-minimap-stairs",this.minimapStairs.style.display="none",this.minimapInner.appendChild(this.minimapStairs),this.bossBanner=document.createElement("div"),this.bossBanner.className="three-boss-banner",this.bossBanner.style.display="none";const s=document.createElement("div");s.className="three-boss-meta-row";const o=document.createElement("div");o.style.display="flex",o.style.alignItems="center",o.style.gap="6px",this.bossTierEl=document.createElement("span"),this.bossTierEl.className="three-boss-tier",this.bossEnragedEl=document.createElement("span"),this.bossEnragedEl.className="three-boss-enraged",this.bossEnragedEl.textContent="ENRAGED",this.bossEnragedEl.style.display="none",o.append(this.bossTierEl,this.bossEnragedEl),this.bossHpTextEl=document.createElement("span"),this.bossHpTextEl.className="three-boss-hp-text",s.append(o,this.bossHpTextEl);const a=document.createElement("div");a.className="three-boss-name-row",this.bossNameEl=document.createElement("span"),this.bossNameEl.className="three-boss-name",a.appendChild(this.bossNameEl);const m=document.createElement("div");m.className="three-boss-track",m.style.position="relative",m.style.overflow="hidden",this.bossHpTrailEl=document.createElement("div"),this.bossHpTrailEl.className="three-boss-fill-trail",this.bossHpTrailEl.style.position="absolute",this.bossHpTrailEl.style.left="0",this.bossHpTrailEl.style.top="0",this.bossHpTrailEl.style.bottom="0",this.bossHpTrailEl.style.height="100%",this.bossHpTrailEl.style.width="100%",this.bossHpTrailEl.style.transformOrigin="left center",this.bossHpTrailEl.style.pointerEvents="none",this.bossHpTrailEl.style.background="linear-gradient(90deg, #fef3c7 0%, #f59e0b 100%)",this.bossHpTrailEl.style.opacity="0.9",this.bossHpTrailEl.style.zIndex="0",this.bossHpFillEl=document.createElement("div"),this.bossHpFillEl.className="three-boss-fill",this.bossHpFillEl.style.position="relative",this.bossHpFillEl.style.zIndex="1",this.bossHpFillEl.style.width="100%",this.bossHpFillEl.style.transformOrigin="left center",m.append(this.bossHpTrailEl,this.bossHpFillEl),this.bossCastRowEl=document.createElement("div"),this.bossCastRowEl.className="three-boss-cast-row",this.bossCastRowEl.style.display="none";const i=document.createElement("div");i.className="three-boss-cast-label",this.bossCastNameEl=document.createElement("span"),this.bossCastTimeEl=document.createElement("span"),i.append(this.bossCastNameEl,this.bossCastTimeEl);const r=document.createElement("div");r.className="three-boss-cast-track",this.bossCastFillEl=document.createElement("div"),this.bossCastFillEl.className="three-boss-cast-fill",this.bossCastFillEl.style.width="100%",this.bossCastFillEl.style.transformOrigin="left center",r.appendChild(this.bossCastFillEl),this.bossCastRowEl.append(i,r),this.bossBanner.append(s,a,m,this.bossCastRowEl),this.bossIntroCard=document.createElement("div"),this.bossIntroCard.className="three-boss-intro",this.bossIntroCard.style.display="none",this.bossIntroCard.style.position="absolute",this.bossIntroCard.style.left="50%",this.bossIntroCard.style.top="22%",this.bossIntroCard.style.flexDirection="column",this.bossIntroCard.style.alignItems="center",this.bossIntroCard.style.gap="5px",this.bossIntroCard.style.pointerEvents="none",this.bossIntroCard.style.zIndex="18",this.bossIntroCard.style.padding="12px 36px 14px",this.bossIntroCard.style.minWidth="280px",this.bossIntroCard.style.maxWidth="460px",this.bossIntroCard.style.textAlign="center",this.bossIntroCard.style.background="radial-gradient(ellipse at center, rgba(14, 11, 16, 0.90) 0%, rgba(14, 11, 16, 0.64) 68%, rgba(14, 11, 16, 0) 100%)",this.bossIntroCard.style.borderTop="1px solid rgba(196, 152, 92, 0.58)",this.bossIntroCard.style.borderBottom="1px solid rgba(196, 152, 92, 0.44)",this.bossIntroSubtitleEl=document.createElement("div"),this.bossIntroSubtitleEl.className="three-boss-intro-subtitle",this.bossIntroSubtitleEl.style.fontFamily='"Cinzel", Georgia, serif',this.bossIntroSubtitleEl.style.fontSize="10px",this.bossIntroSubtitleEl.style.fontWeight="700",this.bossIntroSubtitleEl.style.letterSpacing="0.28em",this.bossIntroSubtitleEl.style.textTransform="uppercase",this.bossIntroSubtitleEl.style.color="#d8aa70",this.bossIntroSubtitleEl.style.textShadow="0 1px 4px rgba(0, 0, 0, 0.95)",this.bossIntroNameEl=document.createElement("div"),this.bossIntroNameEl.className="three-boss-intro-name",this.bossIntroNameEl.style.fontFamily='"Cinzel", Georgia, serif',this.bossIntroNameEl.style.fontSize="23px",this.bossIntroNameEl.style.fontWeight="800",this.bossIntroNameEl.style.letterSpacing="0.1em",this.bossIntroNameEl.style.textTransform="uppercase",this.bossIntroNameEl.style.color="#f8eedc",this.bossIntroNameEl.style.lineHeight="1.15",this.bossIntroNameEl.style.textShadow="0 2px 10px rgba(0, 0, 0, 0.95), 0 0 18px rgba(185, 28, 28, 0.52)";const p=document.createElement("div");p.className="three-boss-intro-divider",p.style.display="flex",p.style.alignItems="center",p.style.justifyContent="center",p.style.gap="8px",p.style.width="100%",p.style.marginTop="2px";const y=document.createElement("div");y.style.height="2px",y.style.width="74px",y.style.background="linear-gradient(90deg, rgba(168, 124, 68, 0) 0%, #c89b5e 84%, #f5d89a 100%)";const w=document.createElement("div");w.style.width="8px",w.style.height="8px",w.style.transform="rotate(45deg)",w.style.background="linear-gradient(135deg, #f5d89a 0%, #9b6b33 100%)",w.style.border="1px solid #3c2411",w.style.boxShadow="0 0 8px rgba(217, 155, 76, 0.65)";const C=document.createElement("div");C.style.height="2px",C.style.width="74px",C.style.background="linear-gradient(270deg, rgba(168, 124, 68, 0) 0%, #c89b5e 84%, #f5d89a 100%)",p.append(y,w,C),this.bossIntroCard.append(this.bossIntroSubtitleEl,this.bossIntroNameEl,p),this.speechBubbleLayer=document.createElement("div"),this.speechBubbleLayer.className="three-hud-layer speech-bubble-layer",this.speechBubbleEl=document.createElement("div"),this.speechBubbleEl.className="three-speech-bubble",this.speechBubbleEl.style.display="none",this.speechSpeakerEl=document.createElement("div"),this.speechSpeakerEl.className="three-speech-speaker",this.speechTextEl=document.createElement("div"),this.speechTextEl.className="three-speech-text",this.speechTailEl=document.createElement("div"),this.speechTailEl.className="three-speech-tail",this.speechTailEl.style.left="0",this.speechBubbleEl.append(this.speechSpeakerEl,this.speechTextEl,this.speechTailEl),this.speechBubbleLayer.appendChild(this.speechBubbleEl),this.overlayRoot.append(this.barsLayer,this.popupsLayer,this.bossBanner,this.bossIntroCard,this.minimapBox,this.overworldLayer,this.speechBubbleLayer),this.host.appendChild(this.overlayRoot)}reattach(e){this.host=e,window.getComputedStyle(e).position==="static"&&(e.style.position="relative"),this.overlayRoot.parentElement!==e&&e.appendChild(this.overlayRoot)}detach(){this.setBossBannerDisplay("none"),this.setBossIntroDisplay("none"),this.setMinimapDisplay("none"),this.hideSpeechBubble(),this.bossCastLinger=null,this.lastBossWindup=null,this.bossIntroState=null,this.announcedBossIds.clear(),this.lastBossIntroDungeonKey="",this.bossHpTrail=null,this.entityHpTrails.clear(),this.overlayRoot.parentElement&&this.overlayRoot.parentElement.removeChild(this.overlayRoot)}notifyBossInterrupted(e){this.lastBossWindup&&this.lastBossWindup.bossId===e&&(this.bossCastLinger={bossId:e,abilityName:this.lastBossWindup.abilityName,colorHex:"#38bdf8",remainingMs:750,interrupted:!0},this.lastBossWindup=null)}pushWorldPopup(e){this.activePopups.push({worldPos:new Z(e.worldX,e.worldY,e.worldZ),text:e.text,colorHex:e.colorHex,isCrit:e.isCrit,ageMs:0,durationMs:e.durationMs}),this.activePopups.length>48&&this.activePopups.shift()}pushPopup(e){const t=Be(e.x,e.y);t.y=1.18;const s=Math.max(0,e.delayMs??0);if(!e.isCrit&&/^\d+$/.test(e.text)){const o=Number(e.text);for(let a=this.activePopups.length-1;a>=0;a--){const m=this.activePopups[a];if(!m.isCrit&&!m.isAlert&&m.colorHex===e.colorHex&&/^\d+$/.test(m.text)&&Math.abs((m.delayMs??0)-s)<=120&&m.ageMs<=(m.delayMs??0)+180&&m.worldPos.distanceToSquared(t)<=.72){m.text=String(Number(m.text)+o),m.ageMs=Math.min(m.ageMs,m.delayMs??0);return}}}this.activePopups.push({worldPos:t,text:e.text,colorHex:e.colorHex,isCrit:e.isCrit,ageMs:0,delayMs:s,durationMs:e.durationMs}),this.activePopups.length>48&&this.activePopups.shift()}pushAlertPopup(e){const t=Be(e.x,e.y);t.y=1.24,this.activePopups.push({worldPos:t,text:e.text,colorHex:e.colorHex,isCrit:!1,isAlert:!0,ageMs:0,durationMs:e.durationMs}),this.activePopups.length>48&&this.activePopups.shift()}clearPopups(){this.activePopups.length=0;for(let e=0;e<this.popupPool.length;e++){const t=this.popupPool[e];t.display!=="none"&&(t.display="none",t.el.style.display="none")}}hideAllBars(){for(let e=0;e<this.barPool.length;e++){const t=this.barPool[e];t.rootDisplay!=="none"&&(t.rootDisplay="none",t.root.style.display="none")}this.hideOverworldLabels(),this.hideSpeechBubble(),this.setBossBannerDisplay("none"),this.setBossIntroDisplay("none"),this.setMinimapDisplay("none")}getDungeonAvoidRects(){return this.lastDungeonAvoidRects}hideSpeechBubble(){this.speechDisplay!=="none"&&(this.speechDisplay="none",this.speechBubbleEl.style.display="none")}setBossBannerDisplay(e){this.bossBannerDisplay!==e&&(this.bossBannerDisplay=e,this.bossBanner.style.display=e)}setBossIntroDisplay(e){this.bossIntroDisplay!==e&&(this.bossIntroDisplay=e,this.bossIntroCard.style.display=e)}setMinimapDisplay(e){this.minimapDisplay!==e&&(this.minimapDisplay=e,this.minimapBox.style.display=e)}updateSpeechBubble(e,t,s,o,a,m,i){if(!m||!o||!a||e<=0||t<=0){this.hideSpeechBubble();return}if(this.tmpVec.copy(a).project(s),this.tmpVec.z<-1||this.tmpVec.z>1){this.hideSpeechBubble();return}const r=this.lastSpeechBubbleId!==o.id;r&&(this.lastSpeechBubbleId=o.id,this.speechSpeakerEl.textContent=o.speakerName,this.speechSpeakerEl.style.color=o.accentHex,this.speechTextEl.textContent=o.text,this.speechBubbleEl.style.borderColor=o.accentHex,this.speechTailEl.style.borderTopColor=o.accentHex),this.speechDisplay!=="block"&&(this.speechDisplay="block",this.speechBubbleEl.style.display="block"),r&&(this.cachedSpeechW=Math.max(110,this.speechBubbleEl.offsetWidth||180),this.cachedSpeechH=Math.max(36,this.speechBubbleEl.offsetHeight||48));const p=Math.min(1,Math.max(0,o.ageMs/180)),y=Math.max(0,o.durationMs-o.ageMs),w=Math.min(1,y/320),C=Math.max(0,Math.min(p,w)),P=.88+.12*p,T=(this.tmpVec.x*.5+.5)*e,M=(-this.tmpVec.y*.5+.5)*t,c=this.cachedSpeechW,x=this.cachedSpeechH;let k=Math.max(10,Math.min(e-10-c,T-c*.5)),S=Math.max(10,Math.min(t-18-x,M-x-12));if(i&&i.length>0)for(let E=0;E<i.length;E++){const D=i[E];k<D.right&&k+c>D.left&&S<D.bottom&&S+x>D.top&&(D.right>=e-4&&D.left-c-8>=8?k=Math.max(8,D.left-c-8):S=Math.min(t-18-x,D.bottom+8))}const d=Math.max(14,Math.min(c-14,T-k)),u=C.toFixed(3);this.speechOpacity!==u&&(this.speechOpacity=u,this.speechBubbleEl.style.opacity=u);const n=`translate3d(${Math.round(k)}px, ${Math.round(S)}px, 0) scale(${P.toFixed(3)})`;this.speechTransform!==n&&(this.speechTransform=n,this.speechBubbleEl.style.transform=n);const v=`translate3d(${Math.round(d)}px, 0, 0) translateX(-50%)`;this.speechTailTransform!==v&&(this.speechTailTransform=v,this.speechTailEl.style.transform=v)}hideOverworldLabels(){for(let e=0;e<this.overworldLabelPool.length;e++){const t=this.overworldLabelPool[e];t.display!=="none"&&(t.display="none",t.el.style.display="none")}}updateOverworldLabels(e,t,s,o){if(e<=0||t<=0||o.length===0){this.hideOverworldLabels();return}const a=[...o].sort((r,p)=>p.priority-r.priority),m=this.scratchPlacedOverworldBoxes;m.length=0;let i=0;for(let r=0;r<a.length&&i<34;r++){const p=a[r];if(this.tmpVec.set(p.worldX,p.worldY,p.worldZ).project(s),this.tmpVec.z<-1||this.tmpVec.z>1)continue;const y=(this.tmpVec.x*.5+.5)*e,w=(-this.tmpVec.y*.5+.5)*t;if(y<36||y>e-36||w<24||w>t-16)continue;const C=Math.min(180,p.label.length*6.2+12),P=18,T=y-C*.5,M=y+C*.5,c=w-P,x=w;let k=!1;for(let u=0;u<m.length;u++){const n=m[u];if(T<n.right&&M>n.left&&c<n.bottom&&x>n.top){k=!0;break}}if(k)continue;m.push({left:T,right:M,top:c,bottom:x});let S=this.overworldLabelPool[i];if(!S){const u=document.createElement("div");u.style.position="absolute",u.style.left="0",u.style.top="0",u.style.padding="1px 6px",u.style.borderRadius="3px",u.style.fontSize="10px",u.style.fontWeight="700",u.style.whiteSpace="nowrap",u.style.pointerEvents="none",u.style.background="rgba(13, 14, 17, 0.84)",u.style.border="1px solid #524130",u.style.textShadow="0 1px 2px rgba(0, 0, 0, 0.95)",this.overworldLayer.appendChild(u),S={el:u,display:"",text:"",color:"",borderColor:"#524130",transform:""},this.overworldLabelPool.push(S)}S.display!=="inline-block"&&(S.display="inline-block",S.el.style.display="inline-block"),S.text!==p.label&&(S.text=p.label,S.el.textContent=p.label),S.color!==p.colorHex&&(S.color=p.colorHex,S.el.style.color=p.colorHex),S.borderColor!==p.borderColorHex&&(S.borderColor=p.borderColorHex,S.el.style.borderColor=p.borderColorHex);const d=`translate3d(${Math.round(y)}px, ${Math.round(w)}px, 0) translate(-50%, -100%)`;S.transform!==d&&(S.transform=d,S.el.style.transform=d),i+=1}for(let r=i;r<this.overworldLabelPool.length;r++){const p=this.overworldLabelPool[r];p.display!=="none"&&(p.display="none",p.el.style.display="none")}}update(e,t,s,o,a){if(!a.inDungeon||!a.dungeon){this.lastDungeonAvoidRects.length=0,this.lastBossIntroDungeonKey="",this.announcedBossIds.clear(),this.bossIntroState=null,this.bossHpTrail=null,this.entityHpTrails.clear(),this.hideAllBars(),this.updatePopupsLayer(e,t,s,o,a.showDamageNumbers,a.animEnabled,0);return}const m=`${a.dungeon.id}:${a.dungeon.floorNumber}`;m!==this.lastBossIntroDungeonKey&&(this.lastBossIntroDungeonKey=m,this.announcedBossIds.clear(),this.bossIntroState=null,this.setBossIntroDisplay("none"),this.bossHpTrail=null,this.entityHpTrails.clear()),this.hideOverworldLabels(),this.bossCastLinger&&e>0&&(this.bossCastLinger.remainingMs-=e,this.bossCastLinger.remainingMs<=0&&(this.bossCastLinger=null));const i=!!(a.activeBoss&&a.activeBoss.hp>0);let r=!1;if(i&&a.activeBoss){const n=a.activeBoss;this.setBossBannerDisplay("flex");const v=n.tierKind==="castle_boss"?"CASTLE LORD":"DUNGEON BOSS";this.bossTierText!==v&&(this.bossTierText=v,this.bossTierEl.textContent=v),this.bossNameText!==n.name&&(this.bossNameText=n.name,this.bossNameEl.textContent=n.name);const E=n.enraged?"inline-block":"none";this.bossEnragedDisplay!==E&&(this.bossEnragedDisplay=E,this.bossEnragedEl.style.display=E);const D=`${Math.max(0,Math.round(n.hp))} / ${Math.max(1,Math.round(n.maxHp))}`;this.bossHpText!==D&&(this.bossHpText=D,this.bossHpTextEl.textContent=D);const f=Math.max(2,Math.min(100,Math.round(n.hp/Math.max(1,n.maxHp)*100))),h=`scaleX(${(f*.01).toFixed(3)})`;this.bossHpFillTransform!==h&&(this.bossHpFillTransform=h,this.bossHpFillEl.style.transform=h),(!this.bossHpTrail||this.bossHpTrail.bossId!==n.id)&&(this.bossHpTrail={bossId:n.id,lastPct:f,trailPct:f,holdMs:0});const B=`scaleX(${(this.stepHpTrail(this.bossHpTrail,f,e,a.animEnabled)*.01).toFixed(3)})`;if(this.bossHpTrailTransform!==B&&(this.bossHpTrailTransform=B,this.bossHpTrailEl.style.transform=B),!this.announcedBossIds.has(n.id)){this.announcedBossIds.add(n.id);const R=n.tierKind==="castle_boss"?"CASTLE SOVEREIGN":"GUARDIAN OF THE DEPTHS";this.bossIntroState={bossId:n.id,name:n.name,subtitle:R,elapsedMs:0,durationMs:2400},this.bossIntroNameEl.textContent=n.name,this.bossIntroSubtitleEl.textContent=R}if(n.activeWindup){const R=Math.max(1,n.activeWindup.totalWindupTurns),N=Math.max(0,n.activeWindup.remainingWindupTurns),L=Math.max(.06,Math.min(1,(R-N+(a.interpAlpha??0))/R));r=!0,this.bossCastRowDisplay!=="flex"&&(this.bossCastRowDisplay="flex",this.bossCastRowEl.style.display="flex");const z=`CASTING: ${n.activeWindup.abilityName}`;this.bossCastNameText!==z&&(this.bossCastNameText=z,this.bossCastNameEl.textContent=z);const F=`${(N*.25).toFixed(1)}s`;this.bossCastTimeText!==F&&(this.bossCastTimeText=F,this.bossCastTimeEl.textContent=F);const W=`scaleX(${L.toFixed(3)})`;this.bossCastFillTransform!==W&&(this.bossCastFillTransform=W,this.bossCastFillEl.style.transform=W),this.bossCastFillBg!==n.activeWindup.colorHex&&(this.bossCastFillBg=n.activeWindup.colorHex,this.bossCastFillEl.style.background=n.activeWindup.colorHex),this.lastBossWindup={bossId:n.id,abilityName:n.activeWindup.abilityName,colorHex:n.activeWindup.colorHex},this.bossCastLinger?.bossId===n.id&&(this.bossCastLinger=null)}else if(this.lastBossWindup&&this.lastBossWindup.bossId===n.id&&!this.bossCastLinger&&(this.bossCastLinger={bossId:n.id,abilityName:this.lastBossWindup.abilityName,colorHex:this.lastBossWindup.colorHex,remainingMs:650},this.lastBossWindup=null),this.bossCastLinger&&this.bossCastLinger.bossId===n.id){r=!0,this.bossCastRowDisplay!=="flex"&&(this.bossCastRowDisplay="flex",this.bossCastRowEl.style.display="flex");const R=this.bossCastLinger.interrupted?`INTERRUPTED: ${this.bossCastLinger.abilityName}`:`CAST: ${this.bossCastLinger.abilityName}`;this.bossCastNameText!==R&&(this.bossCastNameText=R,this.bossCastNameEl.textContent=R);const N=this.bossCastLinger.interrupted?"0.0s":"NOW";this.bossCastTimeText!==N&&(this.bossCastTimeText=N,this.bossCastTimeEl.textContent=N),this.bossCastFillTransform!=="scaleX(1)"&&(this.bossCastFillTransform="scaleX(1)",this.bossCastFillEl.style.transform="scaleX(1)"),this.bossCastFillBg!==this.bossCastLinger.colorHex&&(this.bossCastFillBg=this.bossCastLinger.colorHex,this.bossCastFillEl.style.background=this.bossCastLinger.colorHex)}else this.bossCastRowDisplay!=="none"&&(this.bossCastRowDisplay="none",this.bossCastRowEl.style.display="none")}else this.setBossBannerDisplay("none"),this.bossCastRowDisplay!=="none"&&(this.bossCastRowDisplay="none",this.bossCastRowEl.style.display="none"),this.bossEnragedDisplay!=="none"&&(this.bossEnragedDisplay="none",this.bossEnragedEl.style.display="none"),this.bossCastLinger=null,this.lastBossWindup=null,this.bossHpTrail=null,this.bossIntroState&&(this.bossIntroState=null);if(this.bossIntroState&&i&&a.activeBoss&&a.activeBoss.id===this.bossIntroState.bossId&&a.animEnabled){e>0&&(this.bossIntroState.elapsedMs+=e);const{elapsedMs:n,durationMs:v}=this.bossIntroState;if(n>=v)this.bossIntroState=null,this.setBossIntroDisplay("none");else{const E=Math.min(1,(n+80)/320),D=Math.max(0,v-n),f=Math.min(1,D/540),h=Math.max(0,Math.min(E,f)),g=(1-E)*-10+(1-f)*-6,B=.94+.06*E;this.setBossIntroDisplay("flex");const R=h.toFixed(3);this.bossIntroOpacity!==R&&(this.bossIntroOpacity=R,this.bossIntroCard.style.opacity=R);const N=`translate3d(-50%, ${g.toFixed(1)}px, 0) scale(${B.toFixed(3)})`;this.bossIntroTransform!==N&&(this.bossIntroTransform=N,this.bossIntroCard.style.transform=N)}}else this.setBossIntroDisplay("none");const p=r?100:78;let y=0;const w=this.scratchPlacedBarBoxes;w.length=0,i&&w.push({left:Math.max(0,t*.5-200),right:Math.min(t,t*.5+200),top:0,bottom:p});const C=this.scratchSeenTrailKeys;C.clear();const P=(n,v,E,D,f,h,g,B,R,N,L,z)=>{if(this.tmpVec.set(v.x,E,v.z).project(o),this.tmpVec.z<-1||this.tmpVec.z>1)return;const F=(this.tmpVec.x*.5+.5)*t;let W=(-this.tmpVec.y*.5+.5)*s;if(F<-40||F>t+40||W<-30||W>s+30)return;const A=Math.max(D+6,N?56:B?40:D+4),V=N||B?22:g!==null?13:9;for(let O=0;O<4;O++){const U=F-A*.5,me=F+A*.5,ee=W-V,te=W;let se=null;for(let he=0;he<w.length;he++){const K=w[he];U<K.right&&me>K.left&&ee<K.bottom&&te>K.top&&(se===null||K.top<se)&&(se=K.top)}if(se===null)break;W=Math.min(W-14,se-2)}i&&Math.abs(F-t*.5)<200&&W-V<p&&(W=Math.max(W,p+V)),w.push({left:F-A*.5,right:F+A*.5,top:W-V,bottom:W});const b=this.acquireBarSlot(y++);b.rootDisplay!=="flex"&&(b.rootDisplay="flex",b.root.style.display="flex");const Y=`translate3d(${Math.round(F)}px, ${Math.round(W)}px, 0) translate(-50%, -100%)`;if(b.rootTransform!==Y&&(b.rootTransform=Y,b.root.style.transform=Y),N){b.affixDisplay!=="inline-block"&&(b.affixDisplay="inline-block",b.affixPill.style.display="inline-block"),b.affixText!==N&&(b.affixText=N,b.affixPill.textContent=N);const O=L??"#f8fafc";b.affixColor!==O&&(b.affixColor=O,b.affixPill.style.color=O);const U=z??"rgba(15, 23, 42, 0.9)";b.affixBg!==U&&(b.affixBg=U,b.affixPill.style.background=U)}else b.affixDisplay!=="none"&&(b.affixDisplay="none",b.affixPill.style.display="none");if(B?(b.badgeDisplay!=="inline-block"&&(b.badgeDisplay="inline-block",b.badge.style.display="inline-block"),b.badgeText!==B&&(b.badgeText=B,b.badge.textContent=B),b.badgeColor!==R&&(b.badgeColor=R,b.badge.style.color=R)):b.badgeDisplay!=="none"&&(b.badgeDisplay="none",b.badge.style.display="none"),f>=0){const O=Math.max(4,Math.min(100,Math.round(f*100)));C.add(n);let U=this.entityHpTrails.get(n);U||(U={lastPct:O,trailPct:O,holdMs:0},this.entityHpTrails.set(n,U));const me=this.stepHpTrail(U,O,e,a.animEnabled);b.hpTrackDisplay!=="block"&&(b.hpTrackDisplay="block",b.hpTrack.style.display="block"),b.hpTrackWidth!==D&&(b.hpTrackWidth=D,b.hpTrack.style.width=`${D}px`);const ee=`scaleX(${(me*.01).toFixed(3)})`;b.hpTrailTransform!==ee&&(b.hpTrailTransform=ee,b.hpTrail.style.transform=ee);const te=`scaleX(${(O*.01).toFixed(3)})`;b.hpFillTransform!==te&&(b.hpFillTransform=te,b.hpFill.style.transform=te),b.hpFillBg!==h&&(b.hpFillBg=h,b.hpFill.style.backgroundColor=h)}else b.hpTrackDisplay!=="none"&&(b.hpTrackDisplay="none",b.hpTrack.style.display="none");if(g!==null){b.spTrackDisplay!=="block"&&(b.spTrackDisplay="block",b.spTrack.style.display="block"),b.spTrackWidth!==D&&(b.spTrackWidth=D,b.spTrack.style.width=`${D}px`);const U=`scaleX(${(Math.max(0,Math.min(100,Math.round(g*100)))*.01).toFixed(3)})`;b.spFillTransform!==U&&(b.spFillTransform=U,b.spFill.style.transform=U)}else b.spTrackDisplay!=="none"&&(b.spTrackDisplay="none",b.spTrack.style.display="none")};for(const n of a.heroes){const v=n.hero;if(v.unconscious)P(`hero:${v.id}`,n.worldPos,n.hudOffsetY,28,-1,"#dc2626",null,"Zzz","#9ca3af");else{const E=v.hp/Math.max(1,v.maxHp),D=v.spirit/Math.max(1,v.maxSpirit),f=E<.25?"#ef4444":E<.55?"#f59e0b":"#22c55e";P(`hero:${v.id}`,n.worldPos,n.hudOffsetY,30,E,f,D,"","")}}for(const n of a.summons){const v=n.summon;v.hp<v.maxHp&&P(`summon:${v.id}`,n.worldPos,n.hudOffsetY,20,v.hp/Math.max(1,v.maxHp),"#4ade80",null,"","")}for(const n of a.monsters){const v=n.monster,E=v.tierKind==="dungeon_boss"||v.tierKind==="castle_boss",D=!!(a.activeBoss&&a.activeBoss.id===v.id),f=v.tierKind==="mini_boss";let h="",g="#facc15";v.frozenTurns&&v.frozenTurns>0?(h="FROZEN",g="#7dd3fc"):v.sleepTurns>0?(h="Zzz",g="#93c5fd"):v.stunTurns>0?(h="STUN",g="#facc15"):v.webTurns>0&&(h="WEB",g="#e2e8f0");const B=v.affix?et[v.affix]:void 0,R=!D&&(E||f||v.hp<v.maxHp);if(R||h||B){const N=E?42:f?32:22;P(`monster:${v.id}`,n.worldPos,n.hudOffsetY,N,R?v.hp/Math.max(1,v.maxHp):-1,v.charmedTurns>0?"#a855f7":"#ef4444",null,h,g,B?.label,B?.colorHex,B?.pillBg)}}for(const n of this.entityHpTrails.keys())C.has(n)||this.entityHpTrails.delete(n);for(let n=y;n<this.barPool.length;n++){const v=this.barPool[n];v.rootDisplay!=="none"&&(v.rootDisplay="none",v.root.style.display="none")}const T=t<520,M=T?6:10,c=T?74:148,x=T?54:108,k=Math.max(1.5,Math.min(c/a.dungeon.gridWidth,x/a.dungeon.gridHeight)),S=Math.round(a.dungeon.gridWidth*k)+16,d=Math.round(a.dungeon.gridHeight*k)+16,u={left:Math.max(0,t-M-S-6),right:t,top:0,bottom:M+d+6};this.lastDungeonAvoidRects.length=0,i&&this.lastDungeonAvoidRects.push({left:Math.max(0,t*.5-200),right:Math.min(t,t*.5+200),top:0,bottom:p}),this.lastDungeonAvoidRects.push(u),this.updatePopupsLayer(e,t,s,o,a.showDamageNumbers,a.animEnabled,i?p:0,u),this.updateMinimap(a.dungeon,a.heroes,a.revealed,t)}updatePopupsLayer(e,t,s,o,a,m,i=0,r){if(!m){this.clearPopups();return}const p=i>0;for(let M=this.activePopups.length-1;M>=0;M--){const c=this.activePopups[M];e>0&&(c.ageMs+=e);const x=c.delayMs??0;c.ageMs>=x+c.durationMs&&this.activePopups.splice(M,1)}const y=this.scratchPlacedPopupBoxes;y.length=0,p&&y.push({left:Math.max(0,t*.5-200),right:Math.min(t,t*.5+200),top:0,bottom:i}),r&&y.push(r);const w=y.length,C=(M,c,x,k)=>{const S=M-x*.5,d=M+x*.5,u=c-k,n=c;for(let v=0;v<y.length;v++){const E=y[v];if(S<E.right&&d>E.left&&u<E.bottom&&n>E.top)return!0}return!1},P=(M,c,x,k)=>{const S=x*.5+8,d=Math.max(S,Math.min(Math.max(S,t-S),M)),n=(p&&Math.abs(d-t*.5)<205?i:12)+k,v=Math.max(n,Math.min(Math.max(n,s-10),c));this.tmpClampX=d,this.tmpClampY=v};let T=0;for(let M=0;M<this.activePopups.length;M++){const c=this.activePopups[M],x=c.delayMs??0;if(c.ageMs<x||!a&&!c.isAlert)continue;const k=(c.ageMs-x)/Math.max(1,c.durationMs);if(this.tmpVec.copy(c.worldPos).project(o),this.tmpVec.z<-1||this.tmpVec.z>1)continue;const S=(this.tmpVec.x*.5+.5)*t+(c.isCrit?Math.sin(k*Math.PI)*5:0),d=(-this.tmpVec.y*.5+.5)*s-k*(c.isAlert?16:c.isCrit?26:18),u=c.isAlert?20:c.isCrit?19:16,n=Math.max(24,c.text.length*(c.isCrit?10:8)+10),v=p&&Math.abs(S-t*.5)<205?Math.max(d,i+u):d;let E=0,D=0;P(S,v,n,u);let f=this.tmpClampX,h=this.tmpClampY;if(!c.isAlert){let z=!1;if(c.laneOx!==void 0&&c.laneOy!==void 0&&(P(S+c.laneOx,v+c.laneOy,n,u),C(this.tmpClampX,this.tmpClampY,n,u)||(E=c.laneOx,D=c.laneOy,f=this.tmpClampX,h=this.tmpClampY,z=!0)),!z){let F=!1;for(let W=0;W<De.length;W++){const A=De[W];if(P(S+A[0],v+A[1],n,u),!C(this.tmpClampX,this.tmpClampY,n,u)){E=A[0],D=A[1],f=this.tmpClampX,h=this.tmpClampY,F=!0;break}}if(!F){const W=Math.max(0,y.length-w);for(let A=0;A<10;A++){const V=W+A,b=(V%5-2)*36,Y=(Math.floor(V/5)+1)*18;if(P(S+b,v+Y,n,u),!C(this.tmpClampX,this.tmpClampY,n,u)||A===9){E=b,D=Y,f=this.tmpClampX,h=this.tmpClampY;break}}}c.laneOx=E,c.laneOy=D}}c.isAlert||y.push({left:f-n*.5,right:f+n*.5,top:h-u,bottom:h});const g=this.acquirePopupSlot(T++),B=c.isAlert?"three-float-popup three-alert-popup":"three-float-popup";g.className!==B&&(g.className=B,g.el.className=B),g.display!=="block"&&(g.display="block",g.el.style.display="block"),g.text!==c.text&&(g.text=c.text,g.el.textContent=c.text),g.color!==c.colorHex&&(g.color=c.colorHex,g.el.style.color=c.colorHex);const R=c.isAlert?"16px":c.isCrit?"14px":"12px";g.fontSize!==R&&(g.fontSize=R,g.el.style.fontSize=R);const N=Math.max(0,1-Math.pow(k,1.8)).toFixed(2);g.opacity!==N&&(g.opacity=N,g.el.style.opacity=N);const L=`translate3d(${Math.round(f)}px, ${Math.round(h)}px, 0) translate(-50%, -100%)`;g.transform!==L&&(g.transform=L,g.el.style.transform=L)}for(let M=T;M<this.popupPool.length;M++){const c=this.popupPool[M];c.display!=="none"&&(c.display="none",c.el.style.display="none")}}updateMinimap(e,t,s,o){this.setMinimapDisplay("block");const a=o<520;if(this.minimapCompact!==a){this.minimapCompact=a;const d=a?"6px":"10px";this.minimapBox.style.top=d,this.minimapBox.style.right=d}const m=a?74:148,i=a?54:108,r=Math.max(1.5,Math.min(m/e.gridWidth,i/e.gridHeight)),p=Math.round(e.gridWidth*r),y=Math.round(e.gridHeight*r);let w=0;for(let d=0;d<s.length;d++)w+=s[d];let C=2166136261;const P=e.rooms;for(let d=0;d<P.length;d++){const u=P[d],n=u.explored?u.cleared?2:1:0;C=Math.imul(C^n,16777619)>>>0}let T=0;const M=e.doors;for(let d=0;d<M.length;d++)M[d].open||(T+=1);let c=e.lootDrops.length;const x=e.props;for(let d=0;d<x.length;d++)x[d].looted||(c+=1);if(!this.hasMinimapLayout||a!==this.lastMinimapCompact||e.id!==this.lastMinimapDungeonId||e.floorNumber!==this.lastMinimapFloor||w!==this.lastMinimapRevCount||C!==this.lastMinimapRoomsHash||T!==this.lastMinimapClosedDoors||c!==this.lastMinimapUnlooted){this.hasMinimapLayout=!0,this.lastMinimapCompact=a,this.lastMinimapDungeonId=e.id,this.lastMinimapFloor=e.floorNumber,this.lastMinimapRevCount=w,this.lastMinimapRoomsHash=C,this.lastMinimapClosedDoors=T,this.lastMinimapUnlooted=c,this.minimapInner.style.width=`${p}px`,this.minimapInner.style.height=`${y}px`;const d=this.minimapCanvas;d.width=p,d.height=y,d.style.width=`${p}px`,d.style.height=`${y}px`;const u=typeof d.getContext=="function"?d.getContext("2d"):null;if(u){d.style.display="block",u.clearRect(0,0,p,y),u.fillStyle="#334155";const n=e.gridWidth,v=e.gridHeight;for(let h=0;h<v;h++)for(let g=0;g<n;g++){const B=h*n+g;if(s[B]!==1)continue;const R=e.tiles[B];!R||R==="wall"||R==="void"||u.fillRect(Math.floor(g*r),Math.floor(h*r),Math.ceil(r),Math.ceil(r))}for(const h of e.rooms){if(!h.explored)continue;const g=Math.round(h.x*r),B=Math.round(h.y*r),R=Math.max(3,Math.round(h.width*r)),N=Math.max(3,Math.round(h.height*r));u.fillStyle=h.isBossRoom?"rgba(239, 68, 68, 0.36)":h.isTreasureVault?"rgba(250, 204, 21, 0.28)":h.cleared?"rgba(51, 65, 85, 0.9)":"rgba(71, 85, 105, 0.95)",u.fillRect(g,B,R,N),u.strokeStyle=h.isBossRoom?"rgba(239, 68, 68, 0.9)":h.isTreasureVault?"rgba(250, 204, 21, 0.78)":"rgba(148, 163, 184, 0.55)",u.lineWidth=1,u.strokeRect(g+.5,B+.5,Math.max(1,R-1),Math.max(1,N-1))}u.fillStyle="#fb923c";const E=Math.max(2,Math.round(r));for(const h of e.doors){if(h.open)continue;const g=h.span===2?2:1,B=h.x+(h.orientation==="h"?1:0),R=h.y+(h.orientation==="v"?1:0);if(!(s[h.y*n+h.x]===1||g===2&&s[R*n+B]===1))continue;const L=h.orientation==="h"?Math.max(E,Math.round(r*g)):E,z=h.orientation==="v"?Math.max(E,Math.round(r*g)):E;u.fillRect(Math.round(h.x*r),Math.round(h.y*r),L,z)}u.fillStyle="#4ade80";for(const h of e.props)h.looted||!e.rooms.find(B=>B.id===h.roomId)?.explored||u.fillRect(Math.round(h.x*r),Math.round(h.y*r),3,3);for(const h of e.lootDrops)e.rooms.find(B=>B.id===h.roomId)?.explored&&u.fillRect(Math.round(h.x*r),Math.round(h.y*r),3,3);const D=e.rooms.find(h=>e.exitTile.x>=h.x&&e.exitTile.x<h.x+h.width&&e.exitTile.y>=h.y&&e.exitTile.y<h.y+h.height),f=s[e.exitTile.y*n+e.exitTile.x]===1;if(D?D.explored:f){const h=Math.max(4,Math.round(r+1)),g=Math.round(e.exitTile.x*r),B=Math.round(e.exitTile.y*r);u.fillStyle="#38bdf8",u.fillRect(g,B,h,h),u.strokeStyle="#f8fafc",u.lineWidth=1,u.strokeRect(g+.5,B+.5,Math.max(1,h-1),Math.max(1,h-1))}for(const h of this.minimapRooms)h.style.display="none";for(const h of this.minimapMarkers)h.style.display="none";this.minimapStairs.style.display="none"}else{let n=0;for(const f of e.rooms){if(!f.explored)continue;const h=this.acquireMinimapRoom(n++);h.style.display="block",h.style.left=`${Math.round(f.x*r)}px`,h.style.top=`${Math.round(f.y*r)}px`,h.style.width=`${Math.max(3,Math.round(f.width*r))}px`,h.style.height=`${Math.max(3,Math.round(f.height*r))}px`,h.style.border=f.isBossRoom?"1px solid rgba(239, 68, 68, 0.85)":f.isTreasureVault?"1px solid rgba(250, 204, 21, 0.7)":"1px solid rgba(100, 116, 139, 0.55)",h.style.background=f.isBossRoom?"rgba(239, 68, 68, 0.42)":f.isTreasureVault?"rgba(250, 204, 21, 0.34)":f.cleared?"rgba(51, 65, 85, 0.85)":"rgba(71, 85, 105, 0.9)"}for(let f=n;f<this.minimapRooms.length;f++)this.minimapRooms[f].style.display="none";let v=0;for(const f of e.doors){if(f.open)continue;const h=f.span===2?2:1,g=f.x+(f.orientation==="h"?1:0),B=f.y+(f.orientation==="v"?1:0);if(!(s[f.y*e.gridWidth+f.x]===1||h===2&&s[B*e.gridWidth+g]===1))continue;const N=this.acquireMinimapMarker(v++);N.style.display="block",N.style.left=`${Math.round(f.x*r)}px`,N.style.top=`${Math.round(f.y*r)}px`,N.style.background="#fb923c"}for(const f of e.props){if(f.looted||!e.rooms.find(B=>B.id===f.roomId)?.explored)continue;const g=this.acquireMinimapMarker(v++);g.style.display="block",g.style.left=`${Math.round(f.x*r)}px`,g.style.top=`${Math.round(f.y*r)}px`,g.style.background="#4ade80"}for(const f of e.lootDrops){if(!e.rooms.find(B=>B.id===f.roomId)?.explored)continue;const g=this.acquireMinimapMarker(v++);g.style.display="block",g.style.left=`${Math.round(f.x*r)}px`,g.style.top=`${Math.round(f.y*r)}px`,g.style.background="#4ade80"}for(let f=v;f<this.minimapMarkers.length;f++)this.minimapMarkers[f].style.display="none";const E=e.rooms.find(f=>e.exitTile.x>=f.x&&e.exitTile.x<f.x+f.width&&e.exitTile.y>=f.y&&e.exitTile.y<f.y+f.height),D=s[e.exitTile.y*e.gridWidth+e.exitTile.x]===1;if(E?E.explored:D){this.minimapStairs.style.display="block",this.minimapStairs.style.left=`${Math.round(e.exitTile.x*r)}px`,this.minimapStairs.style.top=`${Math.round(e.exitTile.y*r)}px`;const f=Math.max(4,Math.round(r+1));this.minimapStairs.style.width=`${f}px`,this.minimapStairs.style.height=`${f}px`}else this.minimapStairs.style.display="none"}}let S=0;for(let d=0;d<t.length;d++){const u=t[d].hero,n=this.acquireMinimapHero(S++);n.display!=="block"&&(n.display="block",n.el.style.display="block");const v=`translate3d(${Math.round(u.x*r)-2}px, ${Math.round(u.y*r)-2}px, 0)`;n.transform!==v&&(n.transform=v,n.el.style.transform=v);const E=u.unconscious?"#ef4444":We(u.classId).hex;n.background!==E&&(n.background=E,n.el.style.background=E)}for(let d=S;d<this.minimapHeroes.length;d++){const u=this.minimapHeroes[d];u.display!=="none"&&(u.display="none",u.el.style.display="none")}}acquirePopupSlot(e){let t=this.popupPool[e];if(!t){const s=document.createElement("div");s.className="three-float-popup",this.popupsLayer.appendChild(s),t={el:s,display:"",className:"three-float-popup",text:"",color:"",fontSize:"",opacity:"",transform:""},this.popupPool.push(t)}return t}stepHpTrail(e,t,s,o){if(!o)return e.lastPct=t,e.trailPct=t,e.holdMs=0,t;if(t<e.lastPct-.05&&(e.holdMs=190),t>=e.trailPct)e.trailPct=t,e.holdMs=0;else if(s>0)if(e.holdMs>0)e.holdMs=Math.max(0,e.holdMs-s);else{const a=s/1e3,i=38+(e.trailPct-t)*2.1;e.trailPct=Math.max(t,e.trailPct-i*a)}return e.lastPct=t,e.trailPct}acquireBarSlot(e){let t=this.barPool[e];if(!t){const s=document.createElement("div");s.className="three-entity-hud";const o=document.createElement("span");o.className="three-affix-badge",o.style.display="none";const a=document.createElement("span");a.className="three-entity-badge",a.style.display="none";const m=document.createElement("div");m.className="three-minibar-track",m.style.position="relative",m.style.overflow="hidden";const i=document.createElement("div");i.className="three-minibar-trail",i.style.position="absolute",i.style.left="0",i.style.top="0",i.style.bottom="0",i.style.height="100%",i.style.width="100%",i.style.transformOrigin="left center",i.style.pointerEvents="none",i.style.background="linear-gradient(90deg, #fffbeb 0%, #fbbf24 100%)",i.style.opacity="0.9",i.style.zIndex="0";const r=document.createElement("div");r.className="three-minibar-fill",r.style.position="relative",r.style.zIndex="1",r.style.width="100%",r.style.transformOrigin="left center",m.append(i,r);const p=document.createElement("div");p.className="three-minibar-track spirit";const y=document.createElement("div");y.className="three-minibar-fill spirit",y.style.width="100%",y.style.transformOrigin="left center",p.appendChild(y),s.append(o,a,m,p),this.barsLayer.appendChild(s),t={root:s,affixPill:o,badge:a,hpTrack:m,hpTrail:i,hpFill:r,spTrack:p,spFill:y,rootDisplay:"",rootTransform:"",affixDisplay:"none",affixText:"",affixColor:"",affixBg:"",badgeDisplay:"none",badgeText:"",badgeColor:"",hpTrackDisplay:"",hpTrackWidth:-1,hpTrailTransform:"",hpFillTransform:"",hpFillBg:"",spTrackDisplay:"",spTrackWidth:-1,spFillTransform:""},this.barPool.push(t)}return t}acquireMinimapRoom(e){let t=this.minimapRooms[e];return t||(t=document.createElement("div"),t.className="three-minimap-room",this.minimapInner.insertBefore(t,this.minimapStairs),this.minimapRooms.push(t)),t}acquireMinimapMarker(e){let t=this.minimapMarkers[e];return t||(t=document.createElement("div"),t.className="three-minimap-marker",this.minimapInner.insertBefore(t,this.minimapStairs),this.minimapMarkers.push(t)),t}acquireMinimapHero(e){let t=this.minimapHeroes[e];if(!t){const s=document.createElement("div");s.className="three-minimap-hero",s.style.left="0",s.style.top="0",this.minimapInner.appendChild(s),t={el:s,display:"",transform:"",background:""},this.minimapHeroes.push(t)}return t}dispose(){this.activePopups.length=0,this.lastSpeechBubbleId=null,this.speechDisplay="none",this.speechOpacity="",this.speechTransform="",this.speechTailTransform="",this.bossBannerDisplay="none",this.bossIntroDisplay="none",this.minimapDisplay="none",this.minimapCompact=null,this.hasMinimapLayout=!1,this.bossIntroState=null,this.announcedBossIds.clear(),this.lastBossIntroDungeonKey="",this.bossHpTrail=null,this.entityHpTrails.clear(),this.overlayRoot.parentElement&&this.overlayRoot.parentElement.removeChild(this.overlayRoot),this.popupPool.length=0,this.barPool.length=0,this.overworldLabelPool.length=0,this.minimapRooms.length=0,this.minimapMarkers.length=0,this.minimapHeroes.length=0}}const Q=4,le=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,lt=`
precision highp float;
uniform sampler2D tSource;
uniform vec2 uTexelSize;
uniform vec2 uUvScale;
uniform vec2 uUvMin;
uniform vec2 uUvMax;
uniform float uThreshold;
varying vec2 vUv;

vec3 karisSample(vec2 uv) {
  vec3 c = max(texture2D(tSource, clamp(uv, uUvMin, uUvMax)).rgb, vec3(0.0));
  return min(c, vec3(32.0));
}

float karisWeight(vec3 c) {
  float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return 1.0 / (1.0 + luma);
}

void main() {
  vec2 baseUv = vUv * uUvScale;
  vec2 d = uTexelSize;
  vec3 a = karisSample(baseUv + vec2(-d.x, -d.y));
  vec3 b = karisSample(baseUv + vec2( d.x, -d.y));
  vec3 c = karisSample(baseUv + vec2(-d.x,  d.y));
  vec3 e = karisSample(baseUv + vec2( d.x,  d.y));

  float wa = karisWeight(a);
  float wb = karisWeight(b);
  float wc = karisWeight(c);
  float we = karisWeight(e);
  vec3 avg = (a * wa + b * wb + c * wc + e * we) / max(wa + wb + wc + we, 1e-5);

  float br = max(avg.r, max(avg.g, avg.b));
  float knee = max(uThreshold * 0.25, 0.05);
  float soft = clamp(br - uThreshold + knee, 0.0, 2.0 * knee);
  soft = (soft * soft) / (4.0 * knee + 1e-5);
  float contrib = max(soft, br - uThreshold) / max(br, 1e-5);
  gl_FragColor = vec4(max(avg * contrib, vec3(0.0)), 1.0);
}
`,nt=`
precision highp float;
uniform sampler2D tSource;
uniform vec2 uTexelSize;
uniform vec2 uUvScale;
uniform vec2 uUvMin;
uniform vec2 uUvMax;
varying vec2 vUv;

vec3 tap(vec2 uv) {
  return texture2D(tSource, clamp(uv, uUvMin, uUvMax)).rgb;
}

void main() {
  vec2 baseUv = vUv * uUvScale;
  vec2 d = uTexelSize;
  vec3 c = tap(baseUv) * 0.5;
  c += tap(baseUv + vec2(-d.x, -d.y)) * 0.125;
  c += tap(baseUv + vec2( d.x, -d.y)) * 0.125;
  c += tap(baseUv + vec2(-d.x,  d.y)) * 0.125;
  c += tap(baseUv + vec2( d.x,  d.y)) * 0.125;
  gl_FragColor = vec4(max(c, vec3(0.0)), 1.0);
}
`,ct=`
precision highp float;
uniform sampler2D tSource;
uniform vec2 uTexelSize;
uniform vec2 uUvScale;
uniform vec2 uUvMin;
uniform vec2 uUvMax;
uniform float uSpread;
uniform float uWeight;
varying vec2 vUv;

vec3 tap(vec2 uv) {
  return texture2D(tSource, clamp(uv, uUvMin, uUvMax)).rgb;
}

void main() {
  vec2 baseUv = vUv * uUvScale;
  vec2 d = uTexelSize * uSpread;
  vec3 sum =
    (tap(baseUv + vec2(-d.x * 2.0, 0.0)) +
     tap(baseUv + vec2( d.x * 2.0, 0.0)) +
     tap(baseUv + vec2(0.0, -d.y * 2.0)) +
     tap(baseUv + vec2(0.0,  d.y * 2.0))) * (1.0 / 12.0) +
    (tap(baseUv + vec2(-d.x, -d.y)) +
     tap(baseUv + vec2( d.x, -d.y)) +
     tap(baseUv + vec2(-d.x,  d.y)) +
     tap(baseUv + vec2( d.x,  d.y))) * (2.0 / 12.0);
  gl_FragColor = vec4(max(sum * uWeight, vec3(0.0)), 1.0);
}
`,mt=`
precision highp float;
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform vec2 uSceneUvScale;
uniform vec2 uSceneUvMin;
uniform vec2 uSceneUvMax;
uniform vec2 uBloomUvScale;
uniform vec2 uBloomUvMin;
uniform vec2 uBloomUvMax;
uniform float uBloomStrength;
uniform float uToneMappingExposure;
varying vec2 vUv;

vec3 tmRRTAndODTFit(vec3 v) {
  vec3 a = v * (v + 0.0245786) - 0.000090537;
  vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
  return a / b;
}

vec3 tmACESFilmic(vec3 color) {
  const mat3 ACESInputMat = mat3(
    vec3(0.59719, 0.07600, 0.02840),
    vec3(0.35458, 0.90834, 0.13383),
    vec3(0.04823, 0.01566, 0.83777)
  );
  const mat3 ACESOutputMat = mat3(
    vec3( 1.60475, -0.10208, -0.00327),
    vec3(-0.53108,  1.10813, -0.07276),
    vec3(-0.07367, -0.00605,  1.07602)
  );
  color *= uToneMappingExposure / 0.6;
  color = ACESInputMat * color;
  color = tmRRTAndODTFit(color);
  color = ACESOutputMat * color;
  return clamp(color, 0.0, 1.0);
}

vec3 tmLinearToSRGB(vec3 c) {
  return mix(
    pow(max(c, vec3(0.0)), vec3(0.41666)) * 1.055 - vec3(0.055),
    c * 12.92,
    vec3(lessThanEqual(c, vec3(0.0031308)))
  );
}

void main() {
  vec2 sceneUv = clamp(vUv * uSceneUvScale, uSceneUvMin, uSceneUvMax);
  vec3 col = max(texture2D(tScene, sceneUv).rgb, vec3(0.0));
  if (uBloomStrength > 0.0001) {
    vec2 bloomUv = clamp(vUv * uBloomUvScale, uBloomUvMin, uBloomUvMax);
    col += max(texture2D(tBloom, bloomUv).rgb, vec3(0.0)) * uBloomStrength;
  }
  col = tmACESFilmic(col);
  col = tmLinearToSRGB(col);
  gl_FragColor = vec4(col, 1.0);
}
`;function ht(){const l=new $e;return l.setAttribute("position",new Ce([-1,-1,0,3,-1,0,-1,3,0],3)),l.setAttribute("uv",new Ce([0,0,2,0,0,2],2)),l}class _{enabled=!0;minScale=.75;scale=1;ewmaMs=14;highStreak=0;lowStreak=0;cooldownFrames=0;static STEP=.05;static HIGH_MS=18.5;static LOW_MS=13.5;static DOWN_STREAK=12;static UP_STREAK=45;static COOLDOWN=24;setConfig(e,t){this.enabled=e,this.minScale=Math.max(.5,Math.min(1,t)),this.enabled?this.scale<this.minScale&&(this.scale=this.minScale):(this.scale=1,this.highStreak=0,this.lowStreak=0)}reset(){this.scale=1,this.ewmaMs=14,this.highStreak=0,this.lowStreak=0,this.cooldownFrames=0}getScale(){return this.enabled?this.scale:1}getEwmaMs(){return this.ewmaMs}recordFrameMs(e){if(!this.enabled)return 1;if(!Number.isFinite(e)||e<=0)return this.scale;const t=Math.max(4,Math.min(66,e));if(this.ewmaMs=this.ewmaMs*.85+t*.15,this.cooldownFrames>0)return this.cooldownFrames-=1,this.scale;if(this.ewmaMs>_.HIGH_MS){if(this.highStreak+=1,this.lowStreak=0,this.highStreak>=_.DOWN_STREAK&&this.scale>this.minScale+1e-4){const s=Math.max(this.minScale,Math.round((this.scale-_.STEP)*20)/20);this.scale=s,this.highStreak=0,this.cooldownFrames=_.COOLDOWN}}else if(this.ewmaMs<_.LOW_MS){if(this.lowStreak+=1,this.highStreak=0,this.lowStreak>=_.UP_STREAK&&this.scale<.999){const s=Math.min(1,Math.round((this.scale+_.STEP)*20)/20);this.scale=s,this.lowStreak=0,this.cooldownFrames=_.COOLDOWN}}else this.highStreak=Math.max(0,this.highStreak-1),this.lowStreak=Math.max(0,this.lowStreak-1);return this.scale}}class Nt{webgl=null;scene=null;camera=null;sceneTarget=null;bloomTargets=[];useR11G11B10=!1;fsGeo=null;fsCamera=null;fsScene=null;fsQuad=null;prefilterMat=null;downsampleMat=null;upsampleMat=null;compositeMat=null;timerExt=null;pendingQueries=[];framesSinceGpuSample=999;drs=new _;width=1;height=1;pixelRatio=1;desiredSamples=2;activeSamples=0;available=!1;enabledByPreset=!0;halfRes=!1;bloomOverride=null;viewMode="dungeon";activeStrength=.42;activeRadius=.38;activeThreshold=1.08;tmpUvScale=new I(1,1);tmpUvMin=new I(0,0);tmpUvMax=new I(1,1);mipW=new Int32Array(Q);mipH=new Int32Array(Q);constructor(e,t,s,o,a,m){this.initPipeline(e,t,s,o,a,m)}getEffectiveSamples(e,t){if(!e.capabilities?.isWebGL2||t<=0)return 0;const s=e.capabilities.maxSamples||0;return Math.min(t,s)}createSceneTarget(e,t,s,o){const a=this.getEffectiveSamples(e,o),m={type:Se,format:xe,minFilter:$,magFilter:$,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1,samples:a};try{const i=new ue(t,s,m);return i.texture.name="Torchmarch.PostHDR",this.activeSamples=a,i}catch{if(a>0)try{const i=new ue(t,s,{...m,samples:0});return i.texture.name="Torchmarch.PostHDR_Fallback",this.activeSamples=0,i}catch{return null}return null}}createBloomMipTargets(e,t,s){let o=!1;try{e.capabilities?.isWebGL2&&e.extensions?.get("EXT_color_buffer_float")&&(o=!0)}catch{o=!1}const a=m=>{const i=[];let r=Math.max(1,Math.floor(t*.5)),p=Math.max(1,Math.floor(s*.5));for(let y=0;y<Q;y++){const w=m?{format:Le,type:_e,minFilter:$,magFilter:$,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1,samples:0}:{format:xe,type:Se,minFilter:$,magFilter:$,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1,samples:0},C=new ue(r,p,w);C.texture.name=`Torchmarch.BloomMip${y}`,i.push(C),r=Math.max(1,Math.floor(r*.5)),p=Math.max(1,Math.floor(p*.5))}return i};if(o)try{const m=a(!0);return this.useR11G11B10=!0,m}catch{this.useR11G11B10=!1}return this.useR11G11B10=!1,a(!1)}initPipeline(e,t,s,o,a,m){this.dispose(),this.webgl=e,this.scene=t,this.camera=s,this.width=Math.max(1,Math.floor(o)),this.height=Math.max(1,Math.floor(a)),this.pixelRatio=Math.max(.5,m);const i=Math.max(1,Math.floor(this.width*this.pixelRatio)),r=Math.max(1,Math.floor(this.height*this.pixelRatio)),p=this.createSceneTarget(e,i,r,this.desiredSamples);if(!p){this.available=!1;return}try{const y=this.createBloomMipTargets(e,i,r),w=ht(),C=new Pe(-1,1,1,-1,0,1),P=new Ue,T=new j({uniforms:{tSource:{value:null},uTexelSize:{value:new I(1/i,1/r)},uUvScale:{value:new I(1,1)},uUvMin:{value:new I(0,0)},uUvMax:{value:new I(1,1)},uThreshold:{value:this.activeThreshold}},vertexShader:le,fragmentShader:lt,depthTest:!1,depthWrite:!1,blending:pe,toneMapped:!1}),M=new j({uniforms:{tSource:{value:null},uTexelSize:{value:new I(1,1)},uUvScale:{value:new I(1,1)},uUvMin:{value:new I(0,0)},uUvMax:{value:new I(1,1)}},vertexShader:le,fragmentShader:nt,depthTest:!1,depthWrite:!1,blending:pe,toneMapped:!1}),c=new j({uniforms:{tSource:{value:null},uTexelSize:{value:new I(1,1)},uUvScale:{value:new I(1,1)},uUvMin:{value:new I(0,0)},uUvMax:{value:new I(1,1)},uSpread:{value:1},uWeight:{value:.68}},vertexShader:le,fragmentShader:ct,depthTest:!1,depthWrite:!1,transparent:!0,blending:Oe,toneMapped:!1}),x=new j({uniforms:{tScene:{value:p.texture},tBloom:{value:y[0].texture},uSceneUvScale:{value:new I(1,1)},uSceneUvMin:{value:new I(0,0)},uSceneUvMax:{value:new I(1,1)},uBloomUvScale:{value:new I(1,1)},uBloomUvMin:{value:new I(0,0)},uBloomUvMax:{value:new I(1,1)},uBloomStrength:{value:this.activeStrength},uToneMappingExposure:{value:e.toneMappingExposure??1}},vertexShader:le,fragmentShader:mt,depthTest:!1,depthWrite:!1,blending:pe,toneMapped:!1}),k=new ze(w,x);k.frustumCulled=!1,P.add(k),this.sceneTarget=p,this.bloomTargets=y,this.fsGeo=w,this.fsCamera=C,this.fsScene=P,this.fsQuad=k,this.prefilterMat=T,this.downsampleMat=M,this.upsampleMat=c,this.compositeMat=x,this.available=!0,this.timerExt=null;try{if(e.capabilities?.isWebGL2){const d=e.getContext()?.getExtension("EXT_disjoint_timer_query_webgl2");d&&typeof d.TIME_ELAPSED_EXT=="number"&&typeof d.GPU_DISJOINT_EXT=="number"&&(this.timerExt=d)}}catch{this.timerExt=null}}catch{p.dispose(),this.dispose(),this.available=!1}}ensureSceneTargetSamples(){if(!this.webgl||!this.sceneTarget)return;const e=this.getEffectiveSamples(this.webgl,this.desiredSamples);if(e===this.activeSamples)return;const t=this.sceneTarget.width,s=this.sceneTarget.height,o=this.createSceneTarget(this.webgl,t,s,e);o&&(this.sceneTarget.dispose(),this.sceneTarget=o,this.compositeMat&&(this.compositeMat.uniforms.tScene.value=o.texture))}isBloomEnabled(){return this.viewMode==="map"?!1:(this.bloomOverride!==null?this.bloomOverride:this.enabledByPreset)&&this.activeStrength>1e-4}usesOffscreenTarget(){return!this.available||!this.sceneTarget?!1:this.isBloomEnabled()||this.activeSamples>0||this.drs.getScale()<.999}getSceneTarget(){return this.sceneTarget}getRenderScale(){return this.drs.getScale()}usesPackedBloomFormat(){return this.useR11G11B10}isActive(){return this.usesOffscreenTarget()}setBloomOverride(e){this.bloomOverride=e}recordFrameTime(e){this.framesSinceGpuSample+=1,(!this.timerExt||this.framesSinceGpuSample>30)&&this.drs.recordFrameMs(e)}applyPreset(e){this.enabledByPreset=e.bloomEnabled,this.halfRes=e.bloomHalfRes,this.activeStrength=e.bloomStrength,this.activeRadius=e.bloomRadius,this.activeThreshold=e.bloomThreshold,this.desiredSamples=e.msaaSamples,this.drs.setConfig(e.drsEnabled,e.drsMinScale),this.ensureSceneTargetSamples()}configureForView(e,t){this.viewMode=e,this.enabledByPreset=t.bloomEnabled,this.halfRes=t.bloomHalfRes,this.desiredSamples=t.msaaSamples,this.drs.setConfig(t.drsEnabled,t.drsMinScale),this.ensureSceneTargetSamples();const s=t.bloomStrength>0?t.bloomStrength:.4;e==="map"?(this.activeStrength=0,this.activeRadius=.3,this.activeThreshold=Math.max(1.18,t.bloomThreshold+.08)):e==="overworld"?(this.activeStrength=s*.36,this.activeRadius=.3,this.activeThreshold=Math.max(1.18,t.bloomThreshold+.08)):(this.activeStrength=s,this.activeRadius=t.bloomRadius,this.activeThreshold=t.bloomThreshold)}resize(e,t,s){if(this.width=Math.max(1,Math.floor(e)),this.height=Math.max(1,Math.floor(t)),this.pixelRatio=Math.max(.5,s),!this.available||!this.sceneTarget)return;const o=Math.max(1,Math.floor(this.width*this.pixelRatio)),a=Math.max(1,Math.floor(this.height*this.pixelRatio));if(this.sceneTarget.width!==o||this.sceneTarget.height!==a){this.sceneTarget.setSize(o,a);let m=Math.max(1,Math.floor(o*.5)),i=Math.max(1,Math.floor(a*.5));for(let r=0;r<this.bloomTargets.length;r++)this.bloomTargets[r].setSize(m,i),m=Math.max(1,Math.floor(m*.5)),i=Math.max(1,Math.floor(i*.5))}}rebuild(e,t,s,o,a,m){this.initPipeline(e,t,s,o,a,m)}pollGpuTimerQueries(){if(!this.timerExt||!this.webgl||this.pendingQueries.length===0)return;const e=this.webgl.getContext();if(!e)return;const t=!!e.getParameter(this.timerExt.GPU_DISJOINT_EXT);for(;this.pendingQueries.length>0;){const s=this.pendingQueries[0];if(!!!e.getQueryParameter(s,e.QUERY_RESULT_AVAILABLE))break;if(this.pendingQueries.shift(),!t){const a=Number(e.getQueryParameter(s,e.QUERY_RESULT));Number.isFinite(a)&&a>0&&(this.framesSinceGpuSample=0,this.drs.recordFrameMs(a/1e6))}e.deleteQuery(s)}}beginGpuTimerQuery(){if(!this.timerExt||!this.webgl||this.pendingQueries.length>=3)return null;const e=this.webgl.getContext();if(!e)return null;try{const t=e.createQuery();return t?(e.beginQuery(this.timerExt.TIME_ELAPSED_EXT,t),t):null}catch{return null}}endGpuTimerQuery(e){if(!e||!this.timerExt||!this.webgl)return;const t=this.webgl.getContext();if(t)try{t.endQuery(this.timerExt.TIME_ELAPSED_EXT),this.pendingQueries.push(e)}catch{t.deleteQuery(e)}}setTargetSubRect(e,t,s){e.viewport.set(0,0,t,s),e.scissor.set(0,0,t,s),e.scissorTest=t<e.width||s<e.height}computeSubRectUvs(e,t,s,o,a,m,i){const r=s/Math.max(1,e),p=o/Math.max(1,t),y=.5/Math.max(1,e),w=.5/Math.max(1,t);a.set(r,p),m.set(Math.min(y,r*.5),Math.min(w,p*.5)),i.set(Math.max(m.x,r-y),Math.max(m.y,p-w))}render(){if(!this.usesOffscreenTarget()||!this.webgl||!this.scene||!this.camera||!this.sceneTarget||!this.fsScene||!this.fsCamera||!this.fsQuad||!this.prefilterMat||!this.downsampleMat||!this.upsampleMat||!this.compositeMat)return!1;const e=this.webgl,t=this.sceneTarget,s=e.getRenderTarget(),o=e.autoClear;this.pollGpuTimerQueries();const a=this.beginGpuTimerQuery();try{const m=this.drs.getScale(),i=t.width,r=t.height,p=Math.max(1,Math.min(i,Math.round(i*m))),y=Math.max(1,Math.min(r,Math.round(r*m)));this.setTargetSubRect(t,p,y),e.autoClear=!0,e.setRenderTarget(t),e.render(this.scene,this.camera);const w=this.isBloomEnabled()&&this.bloomTargets.length===Q;let C=1,P=1;if(w){e.autoClear=!1;const M=this.halfRes?Math.min(m,.85):m,c=this.mipW,x=this.mipH;for(let d=0;d<Q;d++){const u=this.bloomTargets[d];c[d]=Math.max(1,Math.min(u.width,Math.round(u.width*M))),x[d]=Math.max(1,Math.min(u.height,Math.round(u.height*M)))}C=c[0],P=x[0];const k=this.bloomTargets[0];this.computeSubRectUvs(i,r,p,y,this.prefilterMat.uniforms.uUvScale.value,this.prefilterMat.uniforms.uUvMin.value,this.prefilterMat.uniforms.uUvMax.value),this.prefilterMat.uniforms.tSource.value=t.texture,this.prefilterMat.uniforms.uTexelSize.value.set(1/i,1/r),this.prefilterMat.uniforms.uThreshold.value=this.activeThreshold,this.setTargetSubRect(k,C,P),this.fsQuad.material=this.prefilterMat,e.setRenderTarget(k),e.render(this.fsScene,this.fsCamera),this.fsQuad.material=this.downsampleMat;for(let d=1;d<Q;d++){const u=this.bloomTargets[d-1],n=this.bloomTargets[d];this.computeSubRectUvs(u.width,u.height,c[d-1],x[d-1],this.downsampleMat.uniforms.uUvScale.value,this.downsampleMat.uniforms.uUvMin.value,this.downsampleMat.uniforms.uUvMax.value),this.downsampleMat.uniforms.tSource.value=u.texture,this.downsampleMat.uniforms.uTexelSize.value.set(1/u.width,1/u.height),this.setTargetSubRect(n,c[d],x[d]),e.setRenderTarget(n),e.render(this.fsScene,this.fsCamera)}this.fsQuad.material=this.upsampleMat;const S=.8+this.activeRadius*1.1;this.upsampleMat.uniforms.uSpread.value=S,this.upsampleMat.uniforms.uWeight.value=.68;for(let d=Q-1;d>=1;d--){const u=this.bloomTargets[d],n=this.bloomTargets[d-1];this.computeSubRectUvs(u.width,u.height,c[d],x[d],this.upsampleMat.uniforms.uUvScale.value,this.upsampleMat.uniforms.uUvMin.value,this.upsampleMat.uniforms.uUvMax.value),this.upsampleMat.uniforms.tSource.value=u.texture,this.upsampleMat.uniforms.uTexelSize.value.set(1/u.width,1/u.height),this.setTargetSubRect(n,c[d-1],x[d-1]),e.setRenderTarget(n),e.render(this.fsScene,this.fsCamera)}}const T=this.compositeMat.uniforms;if(T.tScene.value=t.texture,this.computeSubRectUvs(i,r,p,y,T.uSceneUvScale.value,T.uSceneUvMin.value,T.uSceneUvMax.value),w){const M=this.bloomTargets[0];T.tBloom.value=M.texture,this.computeSubRectUvs(M.width,M.height,C,P,T.uBloomUvScale.value,T.uBloomUvMin.value,T.uBloomUvMax.value),T.uBloomStrength.value=this.activeStrength}else T.uBloomStrength.value=0,this.tmpUvScale.set(1,1),this.tmpUvMin.set(0,0),this.tmpUvMax.set(1,1),T.uBloomUvScale.value.copy(this.tmpUvScale),T.uBloomUvMin.value.copy(this.tmpUvMin),T.uBloomUvMax.value.copy(this.tmpUvMax);return T.uToneMappingExposure.value=e.toneMappingExposure??1,e.autoClear=!1,this.fsQuad.material=this.compositeMat,e.setRenderTarget(null),e.render(this.fsScene,this.fsCamera),!0}catch{return!1}finally{this.endGpuTimerQuery(a),e.autoClear=o,e.setRenderTarget(s)}}dispose(){if(this.webgl&&this.pendingQueries.length>0){const e=this.webgl.getContext();if(e)for(const t of this.pendingQueries)try{e.deleteQuery(t)}catch{}}this.pendingQueries.length=0,this.timerExt=null,this.sceneTarget?.dispose();for(const e of this.bloomTargets)e.dispose();this.bloomTargets.length=0,this.prefilterMat?.dispose(),this.downsampleMat?.dispose(),this.upsampleMat?.dispose(),this.compositeMat?.dispose(),this.fsGeo?.dispose(),this.sceneTarget=null,this.prefilterMat=null,this.downsampleMat=null,this.upsampleMat=null,this.compositeMat=null,this.fsGeo=null,this.fsCamera=null,this.fsScene=null,this.fsQuad=null,this.webgl=null,this.scene=null,this.camera=null,this.activeSamples=0,this.available=!1}}class Ht{geometries=new Map;materials=new Map;textures=new Map;hitFlashMat=null;stealthMat=null;frozenMat=null;contactShadowMat=null;charInkMat=null;box(e,t,s){const o=`box:${e.toFixed(4)}:${t.toFixed(4)}:${s.toFixed(4)}`;let a=this.geometries.get(o);return a||(a=new je(e,t,s),this.geometries.set(o,a)),a}sphere(e,t=10,s=8){const o=`sph:${e.toFixed(4)}:${t}:${s}`;let a=this.geometries.get(o);return a||(a=new Ge(e,t,s),this.geometries.set(o,a)),a}cylinder(e,t,s,o=10,a=!1){const m=`cyl:${e.toFixed(4)}:${t.toFixed(4)}:${s.toFixed(4)}:${o}:${a?1:0}`;let i=this.geometries.get(m);return i||(i=new Ve(e,t,s,o,1,a),this.geometries.set(m,i)),i}cone(e,t,s=8){const o=`cone:${e.toFixed(4)}:${t.toFixed(4)}:${s}`;let a=this.geometries.get(o);return a||(a=new Xe(e,t,s),this.geometries.set(o,a)),a}torus(e,t,s=8,o=16,a=Math.PI*2){const m=`tor:${e.toFixed(4)}:${t.toFixed(4)}:${s}:${o}:${a.toFixed(4)}`;let i=this.geometries.get(m);return i||(i=new Qe(e,t,s,o,a),this.geometries.set(m,i)),i}dodecahedron(e,t=0){const s=`dod:${e.toFixed(4)}:${t}`;let o=this.geometries.get(s);return o||(o=new Ye(e,t),this.geometries.set(s,o)),o}octahedron(e,t=0){const s=`oct:${e.toFixed(4)}:${t}`;let o=this.geometries.get(s);return o||(o=new Ke(e,t),this.geometries.set(s,o)),o}icosahedron(e,t=0){const s=`ico:${e.toFixed(4)}:${t}`;let o=this.geometries.get(s);return o||(o=new Ze(e,t),this.geometries.set(s,o)),o}ring(e,t,s=24,o=0,a=Math.PI*2){const m=`ring:${e.toFixed(4)}:${t.toFixed(4)}:${s}:${o.toFixed(4)}:${a.toFixed(4)}`;let i=this.geometries.get(m);return i||(i=new qe(e,t,s,1,o,a),this.geometries.set(m,i)),i}plane(e,t){const s=`plane:${e.toFixed(4)}:${t.toFixed(4)}`;let o=this.geometries.get(s);return o||(o=new Je(e,t),this.geometries.set(s,o)),o}stdMat(e,t={}){const s=t.roughness??.72,o=t.metalness??.1,a=t.emissive??"",m=t.emissiveIntensity??0,i=t.opacity??1,r=t.transparent??i<1,p=t.depthWrite??!r,y=t.flatShading??!1,w=t.side??ce,C=t.map?t.map.uuid:"",P=t.bumpMap?t.bumpMap.uuid:"",T=t.bumpScale??.02,M=t.creatureMatte?1:0,c=`std:${e}:${s}:${o}:${a}:${m}:${i}:${r}:${p}:${y}:${w}:${C}:${P}:${T}:${M}`;let x=this.materials.get(c);return x||(x=new ae({color:e,roughness:s,metalness:o,emissive:a?new H(a):new H(0),emissiveIntensity:a?m:0,opacity:i,transparent:r,depthWrite:p,flatShading:y,side:w,...t.map?{map:t.map}:{},...t.bumpMap?{bumpMap:t.bumpMap,bumpScale:T}:{}}),t.creatureMatte&&(x.envMapIntensity=.54,x.userData.creatureMatte=!0,x.customProgramCacheKey=()=>"torchmarch_creature_matte_v2",x.onBeforeCompile=k=>{k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
              varying vec3 vTmCreaturePos;
              varying vec3 vTmCreatureWorldPos;
              varying vec3 vTmCreatureWorldNormal;`).replace("#include <project_vertex>",`#include <project_vertex>
              vTmCreaturePos = position;
              vTmCreatureWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
              vTmCreatureWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
              varying vec3 vTmCreaturePos;
              varying vec3 vTmCreatureWorldPos;
              varying vec3 vTmCreatureWorldNormal;`).replace("#include <color_fragment>",`#include <color_fragment>
              float tmBrushA = sin(vTmCreaturePos.x * 46.0 + vTmCreaturePos.y * 34.0 + vTmCreaturePos.z * 41.0);
              float tmBrushB = cos(vTmCreaturePos.y * 58.0 - vTmCreaturePos.x * 29.0 + vTmCreaturePos.z * 37.0);
              float tmGrain = 0.95 + 0.05 * (tmBrushA * tmBrushB);
              float tmHemi = mix(0.88, 1.06, clamp(vTmCreatureWorldNormal.y * 0.5 + 0.5, 0.0, 1.0));
              float tmFootAo = mix(0.86, 1.0, smoothstep(0.0, 0.22, max(0.0, vTmCreatureWorldPos.y)));
              diffuseColor.rgb *= tmGrain * tmHemi * tmFootAo;`)}),this.materials.set(c,x)),x}basicMat(e,t={}){const s=t.opacity??1,o=t.transparent??s<1,a=t.depthWrite??!o,m=t.side??ce,i=`bas:${e}:${s}:${o}:${a}:${m}`;let r=this.materials.get(i);return r||(r=new ne({color:e,opacity:s,transparent:o,depthWrite:a,side:m}),this.materials.set(i,r)),r}getHitFlashMaterial(e,t="tint"){if(e){const s=`special:hit_flash:${t}:${e.uuid}`;let o=this.materials.get(s);if(!o){o=e.clone();const a=t==="peak";o.color.lerp(new H(a?"#fff1f2":"#ef4444"),a?.56:.42),o.emissive=new H(a?"#fb7185":"#dc2626"),o.emissiveIntensity=a?.65:.36,o.roughness=Math.min(e.roughness,a?.42:.55),o.needsUpdate=!0,this.materials.set(s,o)}return o}return this.hitFlashMat||(this.hitFlashMat=new ae({color:"#ff3b30",emissive:new H("#ef4444"),emissiveIntensity:.72,roughness:.35,metalness:.05}),this.materials.set("special:hit_flash",this.hitFlashMat)),this.hitFlashMat}getStealthMaterial(e){if(e){const t=`special:stealth:${e.uuid}`;let s=this.materials.get(t);return s||(s=e.clone(),s.transparent=!0,s.opacity=Math.min(e.opacity,.42),s.depthWrite=!1,s.needsUpdate=!0,this.materials.set(t,s)),s}return this.stealthMat||(this.stealthMat=new ae({color:"#94a3b8",roughness:.72,metalness:.1,transparent:!0,opacity:.42,depthWrite:!1}),this.materials.set("special:stealth",this.stealthMat)),this.stealthMat}getFrozenMaterial(e){if(e){const t=`special:frozen:${e.uuid}`;let s=this.materials.get(t);return s||(s=e.clone(),s.color=e.color.clone().lerp(new H("#7dd3fc"),.55),s.emissive=new H("#0284c7"),s.emissiveIntensity=Math.max(s.emissiveIntensity,.36),s.roughness=.16,s.metalness=.25,s.needsUpdate=!0,this.materials.set(t,s)),s}return this.frozenMat||(this.frozenMat=new ae({color:"#7dd3fc",emissive:new H("#0284c7"),emissiveIntensity:.42,roughness:.16,metalness:.25}),this.materials.set("special:frozen",this.frozenMat)),this.frozenMat}getEnragedMaterial(e){if(e){const t=`special:enraged:${e.uuid}`;let s=this.materials.get(t);return s||(s=e.clone(),s.color=e.color.clone().lerp(new H("#ef4444"),.36),s.emissive=new H("#dc2626"),s.emissiveIntensity=Math.max(s.emissiveIntensity,.56),s.needsUpdate=!0,this.materials.set(t,s)),s}return this.stdMat("#ef4444",{emissive:"#dc2626",emissiveIntensity:.62})}getWarningMaterial(e,t="#f59e0b"){if(e){const s=`special:warn:${t}:${e.uuid}`;let o=this.materials.get(s);if(!o){o=e.clone();const a=new H(t);o.color=e.color.clone().lerp(a,.25),o.emissive=a,o.emissiveIntensity=Math.max(o.emissiveIntensity,.48),o.needsUpdate=!0,this.materials.set(s,o)}return o}return this.stdMat(t,{emissive:t,emissiveIntensity:.55})}getContactShadowTexture(){const e=this.textures.get("contact_shadow");if(e)return e;if(typeof document>"u"){const a=new Uint8Array([0,0,0,96]),m=new be(a,1,1);return m.needsUpdate=!0,this.textures.set("contact_shadow",m),m}const t=document.createElement("canvas");t.width=64,t.height=64;const s=t.getContext("2d");if(s){const a=s.createRadialGradient(32,32,4,32,32,30);a.addColorStop(0,"rgba(6, 8, 12, 0.56)"),a.addColorStop(.55,"rgba(6, 8, 12, 0.28)"),a.addColorStop(1,"rgba(6, 8, 12, 0)"),s.fillStyle=a,s.fillRect(0,0,64,64)}const o=new Re(t);return o.colorSpace=Ne,o.needsUpdate=!0,this.textures.set("contact_shadow",o),o}getContactShadowMaterial(){return this.contactShadowMat||(this.contactShadowMat=new ne({map:this.getContactShadowTexture(),transparent:!0,depthWrite:!1}),this.materials.set("special:contact_shadow",this.contactShadowMat)),this.contactShadowMat}getCharacterInkMaterial(){return this.charInkMat||(this.charInkMat=new ne({color:"#05070c",side:He}),this.materials.set("special:char_ink",this.charInkMat)),this.charInkMat}getGeometryCount(){return this.geometries.size}dispose(){for(const e of this.geometries.values())e.dispose();for(const e of this.materials.values())e.dispose();for(const e of this.textures.values())e.dispose();this.geometries.clear(),this.materials.clear(),this.textures.clear(),this.hitFlashMat=null,this.stealthMat=null,this.frozenMat=null,this.contactShadowMat=null,this.charInkMat=null}}export{G as C,Ht as T,dt as a,Mt as b,Tt as c,St as d,Ct as e,J as f,wt as g,Et as h,Bt as i,Dt as j,Pt as k,kt as l,ft as m,it as n,xt as o,Nt as p,Rt as q,bt as r,Be as s,vt as t,at as u,gt as v,yt as w};
