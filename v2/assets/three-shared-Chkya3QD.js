import{a as Z,ag as ke,k as ye,aJ as we,aK as Re,g as I,aa as te,ac as ie,ap as ve,az as De,S as Pe,aq as fe,ar as Ie,R as Me,a5 as $,aL as He,an as j,aj as le,ao as We,u as N,aM as ce,aN as Te,aO as Ne,aP as me,aQ as Fe,n as Oe,aR as Ue,aS as Ae,r as ze,s as Se,ax as _e,aE as Le,au as $e,aF as je,aI as Ge,aG as Ve,at as Xe,aH as Qe,aT as Ye,aU as Ze}from"./three-vendor-CfG19NVQ.js";import{E as Ke}from"./game-data-LRjdd4Kb.js";const G={yawDeg:45,pitchDeg:35,distance:36,near:.5,far:120,defaultFrustumHalfHeight:5.2,minFrustumHalfHeight:3,maxFrustumHalfHeight:13.5,zoomSpeed:.12,followDamping:8.5,snapThresholdWorld:8,shadowFrustumPadding:12,shadowMapSize:1024,overworldYawDeg:45,overworldPitchDeg:40,overworldFollowDamping:5.5,overworldZoomDamping:4.2,overworldLookAhead:1.9,overworldTravelHalfHeight:5.2,overworldEntryHalfHeight:8.8,overworldOverviewHalfHeight:16.5,overworldMinHalfHeight:3.8,overworldMaxHalfHeight:22,overworldFrustumHalfHeight:5.2,occludeFadeOpacity:.48,occludeWallHeightScale:.28,occludeFadeDamping:14,occludeRayPadding:.85};function qe(c,e,t,s=new Z){const o=Math.cos(e);return s.set(Math.sin(c)*o*t,Math.sin(e)*t,Math.cos(c)*o*t)}function mt(c,e=!1){if(!c.isTraveling||c.isDwellingInTown||e)return{x:0,z:0};const t=Math.sin(c.yaw),s=Math.cos(c.yaw);let o=t,a=s;if(c.hasTarget&&c.targetX!==void 0&&c.targetZ!==void 0){const i=c.targetX-c.x,l=c.targetZ-c.z,p=Math.hypot(i,l);p>.25&&(o=t*.62+i/p*.38,a=s*.62+l/p*.38)}const n=Math.hypot(o,a)||1;return{x:o/n*G.overworldLookAhead,z:a/n*G.overworldLookAhead}}function Je(c=new Z){return qe(ye.degToRad(G.yawDeg),ye.degToRad(G.pitchDeg),G.distance,c)}function ht(c){const e=Math.max(.25,c),t=G.defaultFrustumHalfHeight,s=t*e,o=new ke(-s,s,t,-t,G.near,G.far);return o.position.copy(Je()),o.lookAt(0,0,0),o.updateProjectionMatrix(),o}function pt(c,e,t){const s=Math.max(.25,t),o=e*s;c.left=-o,c.right=o,c.top=e,c.bottom=-e,c.updateProjectionMatrix()}const K=1;function Ce(c,e,t){const s=(c+.5)*K,o=(e+.5)*K;return t?t.set(s,0,o):new Z(s,0,o)}function ut(c,e){return{x:c/K-.5,y:e/K-.5}}function dt(c,e){return{tileX:Math.floor(c/K),tileY:Math.floor(e/K)}}const Ee={low:{quality:"low",shadowsEnabled:!1,shadowMapSize:256,shadowType:Re,shadowRadius:1,maxDpr:1.25,msaaSamples:0,drsEnabled:!0,drsMinScale:.75,dungeonTexSize:256,dungeonTexAnisotropy:2,maxProjectiles:16,maxEffects:16,maxFixtureLights:0,particleDensity:.5,bloomEnabled:!1,bloomStrength:0,bloomRadius:.3,bloomThreshold:1.12,bloomHalfRes:!0,maxVfxLights:0,vfxParticleScale:.5},medium:{quality:"medium",shadowsEnabled:!0,shadowMapSize:512,shadowType:we,shadowRadius:1.8,maxDpr:1.5,msaaSamples:2,drsEnabled:!0,drsMinScale:.75,dungeonTexSize:256,dungeonTexAnisotropy:2,maxProjectiles:32,maxEffects:32,maxFixtureLights:5,particleDensity:.75,bloomEnabled:!0,bloomStrength:.38,bloomRadius:.36,bloomThreshold:1.1,bloomHalfRes:!0,maxVfxLights:2,vfxParticleScale:.8},high:{quality:"high",shadowsEnabled:!0,shadowMapSize:1024,shadowType:we,shadowRadius:2.8,maxDpr:1.5,msaaSamples:4,drsEnabled:!0,drsMinScale:.75,dungeonTexSize:512,dungeonTexAnisotropy:4,maxProjectiles:48,maxEffects:48,maxFixtureLights:6,particleDensity:1,bloomEnabled:!0,bloomStrength:.44,bloomRadius:.4,bloomThreshold:1.08,bloomHalfRes:!1,maxVfxLights:4,vfxParticleScale:1}};function ft(c){return c==="low"||c==="medium"||c==="high"?Ee[c]:Ee.medium}const he={overworld_spring:{emissiveHex:3681824,emissiveIntensity:.22,envMapIntensity:.58,inkHex:2038036,shadowOpacity:.44},overworld_winter:{emissiveHex:2109508,emissiveIntensity:.2,envMapIntensity:.5,inkHex:923172,shadowOpacity:.38},dungeon_stone:{emissiveHex:4008473,emissiveIntensity:.25,envMapIntensity:.62,inkHex:854794,shadowOpacity:.5},dungeon_cave:{emissiveHex:3876887,emissiveIntensity:.25,envMapIntensity:.6,inkHex:789001,shadowOpacity:.5},dungeon_crypt:{emissiveHex:2827330,emissiveIntensity:.26,envMapIntensity:.6,inkHex:920342,shadowOpacity:.5},dungeon_castle:{emissiveHex:4074523,emissiveIntensity:.25,envMapIntensity:.64,inkHex:920587,shadowOpacity:.5}},pe=new I,et=new I,ue=new I,tt=new I;function vt(c,e,t){if(!c.extras.isMeshyLiveHero)return;const s=e==="overworld_spring"||e==="overworld_winter",o=s&&typeof t=="number"&&Number.isFinite(t),a=o?Math.max(0,Math.min(1,t)):e==="overworld_spring"?1:0,n=s&&o?`ow:${Math.round(a*50)}`:e;if(c.root.userData._lastBiomeHarmonyKey===n)return;c.root.userData._lastBiomeHarmonyKey=n;let i,l,p;if(s&&o){const x=he.overworld_winter,w=he.overworld_spring;pe.setHex(x.emissiveHex).lerp(et.setHex(w.emissiveHex),a),ue.setHex(x.inkHex).lerp(tt.setHex(w.inkHex),a),i=x.emissiveIntensity+(w.emissiveIntensity-x.emissiveIntensity)*a,l=x.envMapIntensity+(w.envMapIntensity-x.envMapIntensity)*a,p=x.shadowOpacity+(w.shadowOpacity-x.shadowOpacity)*a}else{const x=he[e];pe.setHex(x.emissiveHex),ue.setHex(x.inkHex),i=x.emissiveIntensity,l=x.envMapIntensity,p=x.shadowOpacity}for(const x of c.tintMeshes){const w=x.baseMat;w instanceof te&&(w.emissive.copy(pe),w.emissiveIntensity=i,w.envMapIntensity=l,w.roughness=.84)}const y=c.extras.inkShaderMaterials;if(y)for(const x of y){const w=x.uniforms?.uInkColor;w&&w.value instanceof I&&w.value.copy(ue)}c.contactShadow&&c.contactShadow.material instanceof ie&&(c.contactShadow.material.opacity=p)}const st=128;function oe(c,e,t){let s=Math.imul(c,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function X(c,e,t,s){const o=c*t,a=e*t,n=Math.floor(o)%t,i=Math.floor(a)%t,l=(n+1)%t,p=(i+1)%t,y=o-Math.floor(o),x=a-Math.floor(a),w=y*y*(3-2*y),R=x*x*(3-2*x),E=oe(n,i,s),M=oe(l,i,s),u=oe(n,p,s),T=oe(l,p,s);return(E+(M-E)*w)*(1-R)+(u+(T-u)*w)*R}let de=null;function q(){if(de)return de;const c=st,e=new Uint8Array(c*c*4);for(let s=0;s<c;s++){const o=s/c;for(let a=0;a<c;a++){const n=a/c,i=X(n,o,4,101),l=X(n,o,8,11),p=X(n,o,8,211),y=X(n,o,16,37),x=X(n,o,16,73),w=X(n,o,16,307),R=X(n,o,32,401),E=l*.65+x*.35,M=i*.52+p*.26+w*.14+R*.08,u=(s*c+a)*4;e[u]=Math.max(0,Math.min(255,Math.round(l*255))),e[u+1]=Math.max(0,Math.min(255,Math.round(y*255))),e[u+2]=Math.max(0,Math.min(255,Math.round(E*255))),e[u+3]=Math.max(0,Math.min(255,Math.round(M*255)))}}const t=new ve(e,c,c,fe,Ie);return t.wrapS=Me,t.wrapT=Me,t.minFilter=$,t.magFilter=$,t.generateMipmaps=!1,t.colorSpace=He,t.name="Torchmarch.SharedTileableNoise128",t.needsUpdate=!0,de=t,t}const xe=`
#include <project_vertex>
vec4 tmWp = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  tmWp = instanceMatrix * tmWp;
#endif
tmWp = modelMatrix * tmWp;
vTmWorldPos = tmWp.xyz;
`;function xt(c,e){const t=new I(e.macroTintDark),s=new I(e.macroTintWarm),o=q();c.userData.dungeonFloorShaderOpts=e,c.customProgramCacheKey=()=>`torchmarch_dungeon_floor_v2_${e.theme}`,c.onBeforeCompile=a=>{a.uniforms.uTmDarkTint={value:t},a.uniforms.uTmWarmTint={value:s},a.uniforms.uTmWetStrength={value:e.wetnessStrength},a.uniforms.uTmMinWetRough={value:e.minWetRoughness},a.uniforms.uTmNoiseTex={value:o},a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTmWorldPos;`).replace("#include <project_vertex>",xe),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
        roughnessFactor = mix(roughnessFactor, uTmMinWetRough, tmWetMask);`)},c.needsUpdate=!0}function bt(c,e){const t=new I(e.abyssColor),s=q();c.userData.dungeonWallShaderOpts=e,c.customProgramCacheKey=()=>`torchmarch_dungeon_wall_v2_${e.cacheTag}`,c.onBeforeCompile=o=>{o.uniforms.uTmAbyssColor={value:t},o.uniforms.uTmFadeStartY={value:e.fadeStartY},o.uniforms.uTmFadeEndY={value:e.fadeEndY},o.uniforms.uTmNoiseAmp={value:e.noiseAmp},o.uniforms.uTmBaseAoH={value:e.baseAoHeight},o.uniforms.uTmNoiseTex={value:s},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTmWorldPos;`).replace("#include <project_vertex>",xe),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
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
        #include <dithering_fragment>`)},c.needsUpdate=!0}function gt(c,e={}){const t=new I(e.deepColor??"#040608"),s=new I(e.shallowColor??"#0d1215"),o=new I(e.rimColor??"#16120e"),a={value:0},n=q();return c.envMapIntensity=.28,c.userData.dungeonPuddleShader=!0,c.customProgramCacheKey=()=>"torchmarch_dungeon_puddle_v4",c.onBeforeCompile=i=>{i.uniforms.uTmTime=a,i.uniforms.uTmDeepCol={value:t},i.uniforms.uTmShallowCol={value:s},i.uniforms.uTmRimCol={value:o},i.uniforms.uTmNoiseTex={value:n},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        varying vec3 vTmWorldPos;
        varying vec2 vTmPuddleUv;`).replace("#include <project_vertex>",`${xe}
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
        normal = normalize(mix(normal, tmRippleViewN, tmWaterMask * 0.62));`)},c.needsUpdate=!0,{uTime:a}}function yt(){if(typeof document>"u"){const o=new ve(new Uint8Array([255,255,255,255]),1,1);return o.needsUpdate=!0,o}const c=64,e=document.createElement("canvas");e.width=c,e.height=c;const t=e.getContext("2d");if(t){const o=c*.5,a=t.createRadialGradient(o,o,0,o,o,o);a.addColorStop(0,"rgba(255, 255, 255, 1.0)"),a.addColorStop(.32,"rgba(255, 255, 255, 0.78)"),a.addColorStop(.7,"rgba(255, 255, 255, 0.22)"),a.addColorStop(1,"rgba(255, 255, 255, 0.0)"),t.fillStyle=a,t.fillRect(0,0,c,c)}const s=new De(e);return s.colorSpace=Pe,s.needsUpdate=!0,s}function wt(c,e){const t=q(),s=!!(e?.splatTex&&e?.envTex&&e?.biomeAlbedoArray&&e?.biomeNormalHeightArray);c.userData.overworldTerrainShader=!0,c.customProgramCacheKey=()=>s?"torchmarch_overworld_terrain_v3_pbr":"torchmarch_overworld_terrain_v2",c.onBeforeCompile=o=>{if(o.uniforms.uOwNoiseTex={value:t},o.uniforms.uOwTime={value:0},c.userData.owTimeUniform=o.uniforms.uOwTime,s&&e&&(o.uniforms.uOwSplatTex={value:e.splatTex},o.uniforms.uOwEnvTex={value:e.envTex},o.uniforms.uOwBiomeAlbedoArray={value:e.biomeAlbedoArray},o.uniforms.uOwBiomeNormalHeightArray={value:e.biomeNormalHeightArray},o.uniforms.uOwTerrainHalf={value:e.terrainHalf??176}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
        roughnessFactor = clamp(owTargetRough + (owBrush - 0.5) * 0.12 - owShoreDamp * 0.28 - owShoulder * 0.08, 0.38, 0.96);`)},c.needsUpdate=!0}const be=new Z(.76,.44,-.47).normalize();function Mt(){const c=q();return new j({vertexColors:!0,transparent:!1,depthWrite:!0,side:le,uniforms:{uTime:{value:0},uRejuvenation:{value:1},uSunDir:{value:be.clone()},uNoiseTex:{value:c}},vertexShader:`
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
    `})}function Tt(){const c=new j({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{uTime:{value:0},uRejuvenation:{value:1},uSunDir:{value:be.clone()}},vertexShader:`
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
    `});return c.flatShading=!1,c}function St(){return new j({side:We,depthWrite:!1,depthTest:!0,fog:!1,uniforms:{uTime:{value:0},uRejuvenation:{value:1},uSunDir:{value:be.clone()},uMapMode:{value:0}},vertexShader:`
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
    `})}function Ct(){const c=q();return new j({transparent:!0,depthWrite:!1,side:le,uniforms:{uTime:{value:0},uRejuvenation:{value:1},uOpacity:{value:.17},uNoiseTex:{value:c}},vertexShader:`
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
    `})}const Be=[[0,0],[0,-20],[-42,-10],[42,-10],[0,22],[-44,16],[44,16],[0,-40],[-42,-30],[42,-30],[-72,-16],[72,-16],[0,-60],[-46,-50],[46,-50],[-74,-36],[74,-36],[0,-80],[-96,-24],[96,-24],[-76,12],[76,12],[-48,-68],[48,-68]];class Et{host;overlayRoot;popupsLayer;barsLayer;overworldLayer;speechBubbleLayer;speechBubbleEl;speechSpeakerEl;speechTextEl;speechTailEl;lastSpeechBubbleId=null;cachedSpeechW=180;cachedSpeechH=48;speechDisplay="none";speechOpacity="";speechTransform="";speechTailTransform="";minimapBox;minimapInner;minimapCanvas;bossBanner;bossTierEl;bossNameEl;bossEnragedEl;bossHpTextEl;bossHpTrailEl;bossHpFillEl;bossCastRowEl;bossCastNameEl;bossCastTimeEl;bossCastFillEl;bossIntroCard;bossIntroSubtitleEl;bossIntroNameEl;bossBannerDisplay="none";bossTierText="";bossNameText="";bossEnragedDisplay="none";bossHpText="";bossHpFillTransform="";bossHpTrailTransform="";bossCastRowDisplay="none";bossCastNameText="";bossCastTimeText="";bossCastFillTransform="";bossCastFillBg="";bossIntroDisplay="none";bossIntroOpacity="";bossIntroTransform="";lastBossIntroDungeonKey="";announcedBossIds=new Set;bossIntroState=null;bossHpTrail=null;entityHpTrails=new Map;bossCastLinger=null;lastBossWindup=null;popupPool=[];activePopups=[];barPool=[];overworldLabelPool=[];minimapRooms=[];minimapMarkers=[];minimapHeroes=[];minimapStairs;minimapDisplay="none";minimapCompact=null;lastMinimapDungeonId="";lastMinimapFloor=-1;lastMinimapCompact=!1;lastMinimapRevCount=-1;lastMinimapRoomsHash=-1;lastMinimapClosedDoors=-1;lastMinimapUnlooted=-1;hasMinimapLayout=!1;lastDungeonAvoidRects=[];tmpVec=new Z;scratchSeenTrailKeys=new Set;scratchPlacedBarBoxes=[];scratchPlacedPopupBoxes=[];scratchPlacedOverworldBoxes=[];tmpClampX=0;tmpClampY=0;constructor(e){this.host=e,window.getComputedStyle(e).position==="static"&&(e.style.position="relative"),this.overlayRoot=document.createElement("div"),this.overlayRoot.className="three-hud-overlay",this.barsLayer=document.createElement("div"),this.barsLayer.className="three-hud-layer",this.overworldLayer=document.createElement("div"),this.overworldLayer.className="three-hud-layer",this.popupsLayer=document.createElement("div"),this.popupsLayer.className="three-hud-layer",this.minimapBox=document.createElement("div"),this.minimapBox.className="three-minimap",this.minimapBox.style.display="none",this.minimapInner=document.createElement("div"),this.minimapInner.className="three-minimap-inner",this.minimapBox.appendChild(this.minimapInner),this.minimapCanvas=document.createElement("canvas"),this.minimapCanvas.className="three-minimap-canvas",this.minimapInner.appendChild(this.minimapCanvas),this.minimapStairs=document.createElement("div"),this.minimapStairs.className="three-minimap-stairs",this.minimapStairs.style.display="none",this.minimapInner.appendChild(this.minimapStairs),this.bossBanner=document.createElement("div"),this.bossBanner.className="three-boss-banner",this.bossBanner.style.display="none";const s=document.createElement("div");s.className="three-boss-meta-row";const o=document.createElement("div");o.style.display="flex",o.style.alignItems="center",o.style.gap="6px",this.bossTierEl=document.createElement("span"),this.bossTierEl.className="three-boss-tier",this.bossEnragedEl=document.createElement("span"),this.bossEnragedEl.className="three-boss-enraged",this.bossEnragedEl.textContent="ENRAGED",this.bossEnragedEl.style.display="none",o.append(this.bossTierEl,this.bossEnragedEl),this.bossHpTextEl=document.createElement("span"),this.bossHpTextEl.className="three-boss-hp-text",s.append(o,this.bossHpTextEl);const a=document.createElement("div");a.className="three-boss-name-row",this.bossNameEl=document.createElement("span"),this.bossNameEl.className="three-boss-name",a.appendChild(this.bossNameEl);const n=document.createElement("div");n.className="three-boss-track",n.style.position="relative",n.style.overflow="hidden",this.bossHpTrailEl=document.createElement("div"),this.bossHpTrailEl.className="three-boss-fill-trail",this.bossHpTrailEl.style.position="absolute",this.bossHpTrailEl.style.left="0",this.bossHpTrailEl.style.top="0",this.bossHpTrailEl.style.bottom="0",this.bossHpTrailEl.style.height="100%",this.bossHpTrailEl.style.width="100%",this.bossHpTrailEl.style.transformOrigin="left center",this.bossHpTrailEl.style.pointerEvents="none",this.bossHpTrailEl.style.background="linear-gradient(90deg, #fef3c7 0%, #f59e0b 100%)",this.bossHpTrailEl.style.opacity="0.9",this.bossHpTrailEl.style.zIndex="0",this.bossHpFillEl=document.createElement("div"),this.bossHpFillEl.className="three-boss-fill",this.bossHpFillEl.style.position="relative",this.bossHpFillEl.style.zIndex="1",this.bossHpFillEl.style.width="100%",this.bossHpFillEl.style.transformOrigin="left center",n.append(this.bossHpTrailEl,this.bossHpFillEl),this.bossCastRowEl=document.createElement("div"),this.bossCastRowEl.className="three-boss-cast-row",this.bossCastRowEl.style.display="none";const i=document.createElement("div");i.className="three-boss-cast-label",this.bossCastNameEl=document.createElement("span"),this.bossCastTimeEl=document.createElement("span"),i.append(this.bossCastNameEl,this.bossCastTimeEl);const l=document.createElement("div");l.className="three-boss-cast-track",this.bossCastFillEl=document.createElement("div"),this.bossCastFillEl.className="three-boss-cast-fill",this.bossCastFillEl.style.width="100%",this.bossCastFillEl.style.transformOrigin="left center",l.appendChild(this.bossCastFillEl),this.bossCastRowEl.append(i,l),this.bossBanner.append(s,a,n,this.bossCastRowEl),this.bossIntroCard=document.createElement("div"),this.bossIntroCard.className="three-boss-intro",this.bossIntroCard.style.display="none",this.bossIntroCard.style.position="absolute",this.bossIntroCard.style.left="50%",this.bossIntroCard.style.top="22%",this.bossIntroCard.style.flexDirection="column",this.bossIntroCard.style.alignItems="center",this.bossIntroCard.style.gap="5px",this.bossIntroCard.style.pointerEvents="none",this.bossIntroCard.style.zIndex="18",this.bossIntroCard.style.padding="12px 36px 14px",this.bossIntroCard.style.minWidth="280px",this.bossIntroCard.style.maxWidth="460px",this.bossIntroCard.style.textAlign="center",this.bossIntroCard.style.background="radial-gradient(ellipse at center, rgba(14, 11, 16, 0.90) 0%, rgba(14, 11, 16, 0.64) 68%, rgba(14, 11, 16, 0) 100%)",this.bossIntroCard.style.borderTop="1px solid rgba(196, 152, 92, 0.58)",this.bossIntroCard.style.borderBottom="1px solid rgba(196, 152, 92, 0.44)",this.bossIntroSubtitleEl=document.createElement("div"),this.bossIntroSubtitleEl.className="three-boss-intro-subtitle",this.bossIntroSubtitleEl.style.fontFamily='"Cinzel", Georgia, serif',this.bossIntroSubtitleEl.style.fontSize="10px",this.bossIntroSubtitleEl.style.fontWeight="700",this.bossIntroSubtitleEl.style.letterSpacing="0.28em",this.bossIntroSubtitleEl.style.textTransform="uppercase",this.bossIntroSubtitleEl.style.color="#d8aa70",this.bossIntroSubtitleEl.style.textShadow="0 1px 4px rgba(0, 0, 0, 0.95)",this.bossIntroNameEl=document.createElement("div"),this.bossIntroNameEl.className="three-boss-intro-name",this.bossIntroNameEl.style.fontFamily='"Cinzel", Georgia, serif',this.bossIntroNameEl.style.fontSize="23px",this.bossIntroNameEl.style.fontWeight="800",this.bossIntroNameEl.style.letterSpacing="0.1em",this.bossIntroNameEl.style.textTransform="uppercase",this.bossIntroNameEl.style.color="#f8eedc",this.bossIntroNameEl.style.lineHeight="1.15",this.bossIntroNameEl.style.textShadow="0 2px 10px rgba(0, 0, 0, 0.95), 0 0 18px rgba(185, 28, 28, 0.52)";const p=document.createElement("div");p.className="three-boss-intro-divider",p.style.display="flex",p.style.alignItems="center",p.style.justifyContent="center",p.style.gap="8px",p.style.width="100%",p.style.marginTop="2px";const y=document.createElement("div");y.style.height="2px",y.style.width="74px",y.style.background="linear-gradient(90deg, rgba(168, 124, 68, 0) 0%, #c89b5e 84%, #f5d89a 100%)";const x=document.createElement("div");x.style.width="8px",x.style.height="8px",x.style.transform="rotate(45deg)",x.style.background="linear-gradient(135deg, #f5d89a 0%, #9b6b33 100%)",x.style.border="1px solid #3c2411",x.style.boxShadow="0 0 8px rgba(217, 155, 76, 0.65)";const w=document.createElement("div");w.style.height="2px",w.style.width="74px",w.style.background="linear-gradient(270deg, rgba(168, 124, 68, 0) 0%, #c89b5e 84%, #f5d89a 100%)",p.append(y,x,w),this.bossIntroCard.append(this.bossIntroSubtitleEl,this.bossIntroNameEl,p),this.speechBubbleLayer=document.createElement("div"),this.speechBubbleLayer.className="three-hud-layer speech-bubble-layer",this.speechBubbleEl=document.createElement("div"),this.speechBubbleEl.className="three-speech-bubble",this.speechBubbleEl.style.display="none",this.speechSpeakerEl=document.createElement("div"),this.speechSpeakerEl.className="three-speech-speaker",this.speechTextEl=document.createElement("div"),this.speechTextEl.className="three-speech-text",this.speechTailEl=document.createElement("div"),this.speechTailEl.className="three-speech-tail",this.speechTailEl.style.left="0",this.speechBubbleEl.append(this.speechSpeakerEl,this.speechTextEl,this.speechTailEl),this.speechBubbleLayer.appendChild(this.speechBubbleEl),this.overlayRoot.append(this.barsLayer,this.popupsLayer,this.bossBanner,this.bossIntroCard,this.minimapBox,this.overworldLayer,this.speechBubbleLayer),this.host.appendChild(this.overlayRoot)}reattach(e){this.host=e,window.getComputedStyle(e).position==="static"&&(e.style.position="relative"),this.overlayRoot.parentElement!==e&&e.appendChild(this.overlayRoot)}detach(){this.setBossBannerDisplay("none"),this.setBossIntroDisplay("none"),this.setMinimapDisplay("none"),this.hideSpeechBubble(),this.bossCastLinger=null,this.lastBossWindup=null,this.bossIntroState=null,this.announcedBossIds.clear(),this.lastBossIntroDungeonKey="",this.bossHpTrail=null,this.entityHpTrails.clear(),this.overlayRoot.parentElement&&this.overlayRoot.parentElement.removeChild(this.overlayRoot)}notifyBossInterrupted(e){this.lastBossWindup&&this.lastBossWindup.bossId===e&&(this.bossCastLinger={bossId:e,abilityName:this.lastBossWindup.abilityName,colorHex:"#38bdf8",remainingMs:750,interrupted:!0},this.lastBossWindup=null)}pushWorldPopup(e){this.activePopups.push({worldPos:new Z(e.worldX,e.worldY,e.worldZ),text:e.text,colorHex:e.colorHex,isCrit:e.isCrit,ageMs:0,durationMs:e.durationMs}),this.activePopups.length>48&&this.activePopups.shift()}pushPopup(e){const t=Ce(e.x,e.y);t.y=1.18;const s=Math.max(0,e.delayMs??0);if(!e.isCrit&&/^\d+$/.test(e.text)){const o=Number(e.text);for(let a=this.activePopups.length-1;a>=0;a--){const n=this.activePopups[a];if(!n.isCrit&&!n.isAlert&&n.colorHex===e.colorHex&&/^\d+$/.test(n.text)&&Math.abs((n.delayMs??0)-s)<=120&&n.ageMs<=(n.delayMs??0)+180&&n.worldPos.distanceToSquared(t)<=.72){n.text=String(Number(n.text)+o),n.ageMs=Math.min(n.ageMs,n.delayMs??0);return}}}this.activePopups.push({worldPos:t,text:e.text,colorHex:e.colorHex,isCrit:e.isCrit,ageMs:0,delayMs:s,durationMs:e.durationMs}),this.activePopups.length>48&&this.activePopups.shift()}pushAlertPopup(e){const t=Ce(e.x,e.y);t.y=1.24,this.activePopups.push({worldPos:t,text:e.text,colorHex:e.colorHex,isCrit:!1,isAlert:!0,ageMs:0,durationMs:e.durationMs}),this.activePopups.length>48&&this.activePopups.shift()}clearPopups(){this.activePopups.length=0;for(let e=0;e<this.popupPool.length;e++){const t=this.popupPool[e];t.display!=="none"&&(t.display="none",t.el.style.display="none")}}hideAllBars(){for(let e=0;e<this.barPool.length;e++){const t=this.barPool[e];t.rootDisplay!=="none"&&(t.rootDisplay="none",t.root.style.display="none")}this.hideOverworldLabels(),this.hideSpeechBubble(),this.setBossBannerDisplay("none"),this.setBossIntroDisplay("none"),this.setMinimapDisplay("none")}getDungeonAvoidRects(){return this.lastDungeonAvoidRects}hideSpeechBubble(){this.speechDisplay!=="none"&&(this.speechDisplay="none",this.speechBubbleEl.style.display="none")}setBossBannerDisplay(e){this.bossBannerDisplay!==e&&(this.bossBannerDisplay=e,this.bossBanner.style.display=e)}setBossIntroDisplay(e){this.bossIntroDisplay!==e&&(this.bossIntroDisplay=e,this.bossIntroCard.style.display=e)}setMinimapDisplay(e){this.minimapDisplay!==e&&(this.minimapDisplay=e,this.minimapBox.style.display=e)}updateSpeechBubble(e,t,s,o,a,n,i){if(!n||!o||!a||e<=0||t<=0){this.hideSpeechBubble();return}if(this.tmpVec.copy(a).project(s),this.tmpVec.z<-1||this.tmpVec.z>1){this.hideSpeechBubble();return}const l=this.lastSpeechBubbleId!==o.id;l&&(this.lastSpeechBubbleId=o.id,this.speechSpeakerEl.textContent=o.speakerName,this.speechSpeakerEl.style.color=o.accentHex,this.speechTextEl.textContent=o.text,this.speechBubbleEl.style.borderColor=o.accentHex,this.speechTailEl.style.borderTopColor=o.accentHex),this.speechDisplay!=="block"&&(this.speechDisplay="block",this.speechBubbleEl.style.display="block"),l&&(this.cachedSpeechW=Math.max(110,this.speechBubbleEl.offsetWidth||180),this.cachedSpeechH=Math.max(36,this.speechBubbleEl.offsetHeight||48));const p=Math.min(1,Math.max(0,o.ageMs/180)),y=Math.max(0,o.durationMs-o.ageMs),x=Math.min(1,y/320),w=Math.max(0,Math.min(p,x)),R=.88+.12*p,E=(this.tmpVec.x*.5+.5)*e,M=(-this.tmpVec.y*.5+.5)*t,u=this.cachedSpeechW,T=this.cachedSpeechH;let P=Math.max(10,Math.min(e-10-u,E-u*.5)),S=Math.max(10,Math.min(t-18-T,M-T-12));if(i&&i.length>0)for(let B=0;B<i.length;B++){const k=i[B];P<k.right&&P+u>k.left&&S<k.bottom&&S+T>k.top&&(k.right>=e-4&&k.left-u-8>=8?P=Math.max(8,k.left-u-8):S=Math.min(t-18-T,k.bottom+8))}const d=Math.max(14,Math.min(u-14,E-P)),h=w.toFixed(3);this.speechOpacity!==h&&(this.speechOpacity=h,this.speechBubbleEl.style.opacity=h);const r=`translate3d(${Math.round(P)}px, ${Math.round(S)}px, 0) scale(${R.toFixed(3)})`;this.speechTransform!==r&&(this.speechTransform=r,this.speechBubbleEl.style.transform=r);const f=`translate3d(${Math.round(d)}px, 0, 0) translateX(-50%)`;this.speechTailTransform!==f&&(this.speechTailTransform=f,this.speechTailEl.style.transform=f)}hideOverworldLabels(){for(let e=0;e<this.overworldLabelPool.length;e++){const t=this.overworldLabelPool[e];t.display!=="none"&&(t.display="none",t.el.style.display="none")}}updateOverworldLabels(e,t,s,o){if(e<=0||t<=0||o.length===0){this.hideOverworldLabels();return}const a=[...o].sort((l,p)=>p.priority-l.priority),n=this.scratchPlacedOverworldBoxes;n.length=0;let i=0;for(let l=0;l<a.length&&i<34;l++){const p=a[l];if(this.tmpVec.set(p.worldX,p.worldY,p.worldZ).project(s),this.tmpVec.z<-1||this.tmpVec.z>1)continue;const y=(this.tmpVec.x*.5+.5)*e,x=(-this.tmpVec.y*.5+.5)*t;if(y<36||y>e-36||x<24||x>t-16)continue;const w=Math.min(180,p.label.length*6.2+12),R=18,E=y-w*.5,M=y+w*.5,u=x-R,T=x;let P=!1;for(let h=0;h<n.length;h++){const r=n[h];if(E<r.right&&M>r.left&&u<r.bottom&&T>r.top){P=!0;break}}if(P)continue;n.push({left:E,right:M,top:u,bottom:T});let S=this.overworldLabelPool[i];if(!S){const h=document.createElement("div");h.style.position="absolute",h.style.left="0",h.style.top="0",h.style.padding="1px 6px",h.style.borderRadius="3px",h.style.fontSize="10px",h.style.fontWeight="700",h.style.whiteSpace="nowrap",h.style.pointerEvents="none",h.style.background="rgba(13, 14, 17, 0.84)",h.style.border="1px solid #524130",h.style.textShadow="0 1px 2px rgba(0, 0, 0, 0.95)",this.overworldLayer.appendChild(h),S={el:h,display:"",text:"",color:"",borderColor:"#524130",transform:""},this.overworldLabelPool.push(S)}S.display!=="inline-block"&&(S.display="inline-block",S.el.style.display="inline-block"),S.text!==p.label&&(S.text=p.label,S.el.textContent=p.label),S.color!==p.colorHex&&(S.color=p.colorHex,S.el.style.color=p.colorHex),S.borderColor!==p.borderColorHex&&(S.borderColor=p.borderColorHex,S.el.style.borderColor=p.borderColorHex);const d=`translate3d(${Math.round(y)}px, ${Math.round(x)}px, 0) translate(-50%, -100%)`;S.transform!==d&&(S.transform=d,S.el.style.transform=d),i+=1}for(let l=i;l<this.overworldLabelPool.length;l++){const p=this.overworldLabelPool[l];p.display!=="none"&&(p.display="none",p.el.style.display="none")}}update(e,t,s,o,a){if(!a.inDungeon||!a.dungeon){this.lastDungeonAvoidRects.length=0,this.lastBossIntroDungeonKey="",this.announcedBossIds.clear(),this.bossIntroState=null,this.bossHpTrail=null,this.entityHpTrails.clear(),this.hideAllBars(),this.updatePopupsLayer(e,t,s,o,a.showDamageNumbers,a.animEnabled,0);return}const n=`${a.dungeon.id}:${a.dungeon.floorNumber}`;n!==this.lastBossIntroDungeonKey&&(this.lastBossIntroDungeonKey=n,this.announcedBossIds.clear(),this.bossIntroState=null,this.setBossIntroDisplay("none"),this.bossHpTrail=null,this.entityHpTrails.clear()),this.hideOverworldLabels(),this.bossCastLinger&&e>0&&(this.bossCastLinger.remainingMs-=e,this.bossCastLinger.remainingMs<=0&&(this.bossCastLinger=null));const i=!!(a.activeBoss&&a.activeBoss.hp>0);let l=!1;if(i&&a.activeBoss){const r=a.activeBoss;this.setBossBannerDisplay("flex");const f=r.tierKind==="castle_boss"?"CASTLE LORD":"DUNGEON BOSS";this.bossTierText!==f&&(this.bossTierText=f,this.bossTierEl.textContent=f),this.bossNameText!==r.name&&(this.bossNameText=r.name,this.bossNameEl.textContent=r.name);const B=r.enraged?"inline-block":"none";this.bossEnragedDisplay!==B&&(this.bossEnragedDisplay=B,this.bossEnragedEl.style.display=B);const k=`${Math.max(0,Math.round(r.hp))} / ${Math.max(1,Math.round(r.maxHp))}`;this.bossHpText!==k&&(this.bossHpText=k,this.bossHpTextEl.textContent=k);const v=Math.max(2,Math.min(100,Math.round(r.hp/Math.max(1,r.maxHp)*100))),m=`scaleX(${(v*.01).toFixed(3)})`;this.bossHpFillTransform!==m&&(this.bossHpFillTransform=m,this.bossHpFillEl.style.transform=m),(!this.bossHpTrail||this.bossHpTrail.bossId!==r.id)&&(this.bossHpTrail={bossId:r.id,lastPct:v,trailPct:v,holdMs:0});const C=`scaleX(${(this.stepHpTrail(this.bossHpTrail,v,e,a.animEnabled)*.01).toFixed(3)})`;if(this.bossHpTrailTransform!==C&&(this.bossHpTrailTransform=C,this.bossHpTrailEl.style.transform=C),!this.announcedBossIds.has(r.id)){this.announcedBossIds.add(r.id);const D=r.tierKind==="castle_boss"?"CASTLE SOVEREIGN":"GUARDIAN OF THE DEPTHS";this.bossIntroState={bossId:r.id,name:r.name,subtitle:D,elapsedMs:0,durationMs:2400},this.bossIntroNameEl.textContent=r.name,this.bossIntroSubtitleEl.textContent=D}if(r.activeWindup){const D=Math.max(1,r.activeWindup.totalWindupTurns),W=Math.max(0,r.activeWindup.remainingWindupTurns),L=Math.max(.06,Math.min(1,(D-W+(a.interpAlpha??0))/D));l=!0,this.bossCastRowDisplay!=="flex"&&(this.bossCastRowDisplay="flex",this.bossCastRowEl.style.display="flex");const z=`CASTING: ${r.activeWindup.abilityName}`;this.bossCastNameText!==z&&(this.bossCastNameText=z,this.bossCastNameEl.textContent=z);const F=`${(W*.25).toFixed(1)}s`;this.bossCastTimeText!==F&&(this.bossCastTimeText=F,this.bossCastTimeEl.textContent=F);const H=`scaleX(${L.toFixed(3)})`;this.bossCastFillTransform!==H&&(this.bossCastFillTransform=H,this.bossCastFillEl.style.transform=H),this.bossCastFillBg!==r.activeWindup.colorHex&&(this.bossCastFillBg=r.activeWindup.colorHex,this.bossCastFillEl.style.background=r.activeWindup.colorHex),this.lastBossWindup={bossId:r.id,abilityName:r.activeWindup.abilityName,colorHex:r.activeWindup.colorHex},this.bossCastLinger?.bossId===r.id&&(this.bossCastLinger=null)}else if(this.lastBossWindup&&this.lastBossWindup.bossId===r.id&&!this.bossCastLinger&&(this.bossCastLinger={bossId:r.id,abilityName:this.lastBossWindup.abilityName,colorHex:this.lastBossWindup.colorHex,remainingMs:650},this.lastBossWindup=null),this.bossCastLinger&&this.bossCastLinger.bossId===r.id){l=!0,this.bossCastRowDisplay!=="flex"&&(this.bossCastRowDisplay="flex",this.bossCastRowEl.style.display="flex");const D=this.bossCastLinger.interrupted?`INTERRUPTED: ${this.bossCastLinger.abilityName}`:`CAST: ${this.bossCastLinger.abilityName}`;this.bossCastNameText!==D&&(this.bossCastNameText=D,this.bossCastNameEl.textContent=D);const W=this.bossCastLinger.interrupted?"0.0s":"NOW";this.bossCastTimeText!==W&&(this.bossCastTimeText=W,this.bossCastTimeEl.textContent=W),this.bossCastFillTransform!=="scaleX(1)"&&(this.bossCastFillTransform="scaleX(1)",this.bossCastFillEl.style.transform="scaleX(1)"),this.bossCastFillBg!==this.bossCastLinger.colorHex&&(this.bossCastFillBg=this.bossCastLinger.colorHex,this.bossCastFillEl.style.background=this.bossCastLinger.colorHex)}else this.bossCastRowDisplay!=="none"&&(this.bossCastRowDisplay="none",this.bossCastRowEl.style.display="none")}else this.setBossBannerDisplay("none"),this.bossCastRowDisplay!=="none"&&(this.bossCastRowDisplay="none",this.bossCastRowEl.style.display="none"),this.bossEnragedDisplay!=="none"&&(this.bossEnragedDisplay="none",this.bossEnragedEl.style.display="none"),this.bossCastLinger=null,this.lastBossWindup=null,this.bossHpTrail=null,this.bossIntroState&&(this.bossIntroState=null);if(this.bossIntroState&&i&&a.activeBoss&&a.activeBoss.id===this.bossIntroState.bossId&&a.animEnabled){e>0&&(this.bossIntroState.elapsedMs+=e);const{elapsedMs:r,durationMs:f}=this.bossIntroState;if(r>=f)this.bossIntroState=null,this.setBossIntroDisplay("none");else{const B=Math.min(1,(r+80)/320),k=Math.max(0,f-r),v=Math.min(1,k/540),m=Math.max(0,Math.min(B,v)),g=(1-B)*-10+(1-v)*-6,C=.94+.06*B;this.setBossIntroDisplay("flex");const D=m.toFixed(3);this.bossIntroOpacity!==D&&(this.bossIntroOpacity=D,this.bossIntroCard.style.opacity=D);const W=`translate3d(-50%, ${g.toFixed(1)}px, 0) scale(${C.toFixed(3)})`;this.bossIntroTransform!==W&&(this.bossIntroTransform=W,this.bossIntroCard.style.transform=W)}}else this.setBossIntroDisplay("none");const p=l?100:78;let y=0;const x=this.scratchPlacedBarBoxes;x.length=0,i&&x.push({left:Math.max(0,t*.5-200),right:Math.min(t,t*.5+200),top:0,bottom:p});const w=this.scratchSeenTrailKeys;w.clear();const R=(r,f,B,k,v,m,g,C,D,W,L,z)=>{if(this.tmpVec.set(f.x,B,f.z).project(o),this.tmpVec.z<-1||this.tmpVec.z>1)return;const F=(this.tmpVec.x*.5+.5)*t;let H=(-this.tmpVec.y*.5+.5)*s;if(F<-40||F>t+40||H<-30||H>s+30)return;const O=Math.max(k+6,W?56:C?40:k+4),V=W||C?22:g!==null?13:9;for(let A=0;A<3;A++){const U=F-O*.5,re=F+O*.5,J=H-V,ee=H;let ge=!1;for(let ne=0;ne<x.length;ne++){const se=x[ne];if(U<se.right&&re>se.left&&J<se.bottom&&ee>se.top){ge=!0;break}}if(!ge)break;H-=14}i&&Math.abs(F-t*.5)<200&&H-V<p&&(H=Math.max(H,p+V)),x.push({left:F-O*.5,right:F+O*.5,top:H-V,bottom:H});const b=this.acquireBarSlot(y++);b.rootDisplay!=="flex"&&(b.rootDisplay="flex",b.root.style.display="flex");const Y=`translate3d(${Math.round(F)}px, ${Math.round(H)}px, 0) translate(-50%, -100%)`;if(b.rootTransform!==Y&&(b.rootTransform=Y,b.root.style.transform=Y),W){b.affixDisplay!=="inline-block"&&(b.affixDisplay="inline-block",b.affixPill.style.display="inline-block"),b.affixText!==W&&(b.affixText=W,b.affixPill.textContent=W);const A=L??"#f8fafc";b.affixColor!==A&&(b.affixColor=A,b.affixPill.style.color=A);const U=z??"rgba(15, 23, 42, 0.9)";b.affixBg!==U&&(b.affixBg=U,b.affixPill.style.background=U)}else b.affixDisplay!=="none"&&(b.affixDisplay="none",b.affixPill.style.display="none");if(C?(b.badgeDisplay!=="inline-block"&&(b.badgeDisplay="inline-block",b.badge.style.display="inline-block"),b.badgeText!==C&&(b.badgeText=C,b.badge.textContent=C),b.badgeColor!==D&&(b.badgeColor=D,b.badge.style.color=D)):b.badgeDisplay!=="none"&&(b.badgeDisplay="none",b.badge.style.display="none"),v>=0){const A=Math.max(4,Math.min(100,Math.round(v*100)));w.add(r);let U=this.entityHpTrails.get(r);U||(U={lastPct:A,trailPct:A,holdMs:0},this.entityHpTrails.set(r,U));const re=this.stepHpTrail(U,A,e,a.animEnabled);b.hpTrackDisplay!=="block"&&(b.hpTrackDisplay="block",b.hpTrack.style.display="block"),b.hpTrackWidth!==k&&(b.hpTrackWidth=k,b.hpTrack.style.width=`${k}px`);const J=`scaleX(${(re*.01).toFixed(3)})`;b.hpTrailTransform!==J&&(b.hpTrailTransform=J,b.hpTrail.style.transform=J);const ee=`scaleX(${(A*.01).toFixed(3)})`;b.hpFillTransform!==ee&&(b.hpFillTransform=ee,b.hpFill.style.transform=ee),b.hpFillBg!==m&&(b.hpFillBg=m,b.hpFill.style.backgroundColor=m)}else b.hpTrackDisplay!=="none"&&(b.hpTrackDisplay="none",b.hpTrack.style.display="none");if(g!==null){b.spTrackDisplay!=="block"&&(b.spTrackDisplay="block",b.spTrack.style.display="block"),b.spTrackWidth!==k&&(b.spTrackWidth=k,b.spTrack.style.width=`${k}px`);const U=`scaleX(${(Math.max(0,Math.min(100,Math.round(g*100)))*.01).toFixed(3)})`;b.spFillTransform!==U&&(b.spFillTransform=U,b.spFill.style.transform=U)}else b.spTrackDisplay!=="none"&&(b.spTrackDisplay="none",b.spTrack.style.display="none")};for(const r of a.heroes){const f=r.hero;if(f.unconscious)R(`hero:${f.id}`,r.worldPos,r.hudOffsetY,24,-1,"#dc2626",null,"Zzz","#9ca3af");else{const B=f.hp/Math.max(1,f.maxHp),k=f.spirit/Math.max(1,f.maxSpirit);R(`hero:${f.id}`,r.worldPos,r.hudOffsetY,26,B,B<.25?"#ef4444":"#dc2626",k,"","")}}for(const r of a.summons){const f=r.summon;f.hp<f.maxHp&&R(`summon:${f.id}`,r.worldPos,r.hudOffsetY,20,f.hp/Math.max(1,f.maxHp),"#4ade80",null,"","")}for(const r of a.monsters){const f=r.monster,B=f.tierKind==="dungeon_boss"||f.tierKind==="castle_boss",k=!!(a.activeBoss&&a.activeBoss.id===f.id),v=f.tierKind==="mini_boss";let m="",g="#facc15";f.frozenTurns&&f.frozenTurns>0?(m="FROZEN",g="#7dd3fc"):f.sleepTurns>0?(m="Zzz",g="#93c5fd"):f.stunTurns>0?(m="STUN",g="#facc15"):f.webTurns>0&&(m="WEB",g="#e2e8f0");const C=f.affix?Ke[f.affix]:void 0,D=!k&&(B||v||f.hp<f.maxHp);if(D||m||C){const W=B?42:v?32:22;R(`monster:${f.id}`,r.worldPos,r.hudOffsetY,W,D?f.hp/Math.max(1,f.maxHp):-1,f.charmedTurns>0?"#a855f7":"#ef4444",null,m,g,C?.label,C?.colorHex,C?.pillBg)}}for(const r of this.entityHpTrails.keys())w.has(r)||this.entityHpTrails.delete(r);for(let r=y;r<this.barPool.length;r++){const f=this.barPool[r];f.rootDisplay!=="none"&&(f.rootDisplay="none",f.root.style.display="none")}const E=t<520,M=E?6:10,u=E?74:148,T=E?54:108,P=Math.max(1.5,Math.min(u/a.dungeon.gridWidth,T/a.dungeon.gridHeight)),S=Math.round(a.dungeon.gridWidth*P)+16,d=Math.round(a.dungeon.gridHeight*P)+16,h={left:Math.max(0,t-M-S-6),right:t,top:0,bottom:M+d+6};this.lastDungeonAvoidRects.length=0,i&&this.lastDungeonAvoidRects.push({left:Math.max(0,t*.5-200),right:Math.min(t,t*.5+200),top:0,bottom:p}),this.lastDungeonAvoidRects.push(h),this.updatePopupsLayer(e,t,s,o,a.showDamageNumbers,a.animEnabled,i?p:0,h),this.updateMinimap(a.dungeon,a.heroes,a.revealed,t)}updatePopupsLayer(e,t,s,o,a,n,i=0,l){if(!n){this.clearPopups();return}const p=i>0;for(let M=this.activePopups.length-1;M>=0;M--){const u=this.activePopups[M];e>0&&(u.ageMs+=e);const T=u.delayMs??0;u.ageMs>=T+u.durationMs&&this.activePopups.splice(M,1)}const y=this.scratchPlacedPopupBoxes;y.length=0,p&&y.push({left:Math.max(0,t*.5-200),right:Math.min(t,t*.5+200),top:0,bottom:i}),l&&y.push(l);const x=y.length,w=(M,u,T,P)=>{const S=M-T*.5,d=M+T*.5,h=u-P,r=u;for(let f=0;f<y.length;f++){const B=y[f];if(S<B.right&&d>B.left&&h<B.bottom&&r>B.top)return!0}return!1},R=(M,u,T,P)=>{const S=T*.5+8,d=Math.max(S,Math.min(Math.max(S,t-S),M)),r=(p&&Math.abs(d-t*.5)<205?i:12)+P,f=Math.max(r,Math.min(Math.max(r,s-10),u));this.tmpClampX=d,this.tmpClampY=f};let E=0;for(let M=0;M<this.activePopups.length;M++){const u=this.activePopups[M],T=u.delayMs??0;if(u.ageMs<T||!a&&!u.isAlert)continue;const P=(u.ageMs-T)/Math.max(1,u.durationMs);if(this.tmpVec.copy(u.worldPos).project(o),this.tmpVec.z<-1||this.tmpVec.z>1)continue;const S=(this.tmpVec.x*.5+.5)*t+(u.isCrit?Math.sin(P*Math.PI)*5:0),d=(-this.tmpVec.y*.5+.5)*s-P*(u.isAlert?16:u.isCrit?26:18),h=u.isAlert?20:u.isCrit?19:16,r=Math.max(24,u.text.length*(u.isCrit?10:8)+10),f=p&&Math.abs(S-t*.5)<205?Math.max(d,i+h):d;let B=0,k=0;R(S,f,r,h);let v=this.tmpClampX,m=this.tmpClampY;if(!u.isAlert){let z=!1;if(u.laneOx!==void 0&&u.laneOy!==void 0&&(R(S+u.laneOx,f+u.laneOy,r,h),w(this.tmpClampX,this.tmpClampY,r,h)||(B=u.laneOx,k=u.laneOy,v=this.tmpClampX,m=this.tmpClampY,z=!0)),!z){let F=!1;for(let H=0;H<Be.length;H++){const O=Be[H];if(R(S+O[0],f+O[1],r,h),!w(this.tmpClampX,this.tmpClampY,r,h)){B=O[0],k=O[1],v=this.tmpClampX,m=this.tmpClampY,F=!0;break}}if(!F){const H=Math.max(0,y.length-x);for(let O=0;O<10;O++){const V=H+O,b=(V%5-2)*36,Y=(Math.floor(V/5)+1)*18;if(R(S+b,f+Y,r,h),!w(this.tmpClampX,this.tmpClampY,r,h)||O===9){B=b,k=Y,v=this.tmpClampX,m=this.tmpClampY;break}}}u.laneOx=B,u.laneOy=k}}u.isAlert||y.push({left:v-r*.5,right:v+r*.5,top:m-h,bottom:m});const g=this.acquirePopupSlot(E++),C=u.isAlert?"three-float-popup three-alert-popup":"three-float-popup";g.className!==C&&(g.className=C,g.el.className=C),g.display!=="block"&&(g.display="block",g.el.style.display="block"),g.text!==u.text&&(g.text=u.text,g.el.textContent=u.text),g.color!==u.colorHex&&(g.color=u.colorHex,g.el.style.color=u.colorHex);const D=u.isAlert?"16px":u.isCrit?"14px":"12px";g.fontSize!==D&&(g.fontSize=D,g.el.style.fontSize=D);const W=Math.max(0,1-Math.pow(P,1.8)).toFixed(2);g.opacity!==W&&(g.opacity=W,g.el.style.opacity=W);const L=`translate3d(${Math.round(v)}px, ${Math.round(m)}px, 0) translate(-50%, -100%)`;g.transform!==L&&(g.transform=L,g.el.style.transform=L)}for(let M=E;M<this.popupPool.length;M++){const u=this.popupPool[M];u.display!=="none"&&(u.display="none",u.el.style.display="none")}}updateMinimap(e,t,s,o){this.setMinimapDisplay("block");const a=o<520;if(this.minimapCompact!==a){this.minimapCompact=a;const d=a?"6px":"10px";this.minimapBox.style.top=d,this.minimapBox.style.right=d}const n=a?74:148,i=a?54:108,l=Math.max(1.5,Math.min(n/e.gridWidth,i/e.gridHeight)),p=Math.round(e.gridWidth*l),y=Math.round(e.gridHeight*l);let x=0;for(let d=0;d<s.length;d++)x+=s[d];let w=2166136261;const R=e.rooms;for(let d=0;d<R.length;d++){const h=R[d],r=h.explored?h.cleared?2:1:0;w=Math.imul(w^r,16777619)>>>0}let E=0;const M=e.doors;for(let d=0;d<M.length;d++)M[d].open||(E+=1);let u=e.lootDrops.length;const T=e.props;for(let d=0;d<T.length;d++)T[d].looted||(u+=1);if(!this.hasMinimapLayout||a!==this.lastMinimapCompact||e.id!==this.lastMinimapDungeonId||e.floorNumber!==this.lastMinimapFloor||x!==this.lastMinimapRevCount||w!==this.lastMinimapRoomsHash||E!==this.lastMinimapClosedDoors||u!==this.lastMinimapUnlooted){this.hasMinimapLayout=!0,this.lastMinimapCompact=a,this.lastMinimapDungeonId=e.id,this.lastMinimapFloor=e.floorNumber,this.lastMinimapRevCount=x,this.lastMinimapRoomsHash=w,this.lastMinimapClosedDoors=E,this.lastMinimapUnlooted=u,this.minimapInner.style.width=`${p}px`,this.minimapInner.style.height=`${y}px`;const d=this.minimapCanvas;d.width=p,d.height=y,d.style.width=`${p}px`,d.style.height=`${y}px`;const h=typeof d.getContext=="function"?d.getContext("2d"):null;if(h){d.style.display="block",h.clearRect(0,0,p,y),h.fillStyle="#334155";const r=e.gridWidth,f=e.gridHeight;for(let m=0;m<f;m++)for(let g=0;g<r;g++){const C=m*r+g;if(s[C]!==1)continue;const D=e.tiles[C];!D||D==="wall"||D==="void"||h.fillRect(Math.floor(g*l),Math.floor(m*l),Math.ceil(l),Math.ceil(l))}for(const m of e.rooms){if(!m.explored)continue;const g=Math.round(m.x*l),C=Math.round(m.y*l),D=Math.max(3,Math.round(m.width*l)),W=Math.max(3,Math.round(m.height*l));h.fillStyle=m.isBossRoom?"rgba(239, 68, 68, 0.36)":m.isTreasureVault?"rgba(250, 204, 21, 0.28)":m.cleared?"rgba(51, 65, 85, 0.9)":"rgba(71, 85, 105, 0.95)",h.fillRect(g,C,D,W),h.strokeStyle=m.isBossRoom?"rgba(239, 68, 68, 0.9)":m.isTreasureVault?"rgba(250, 204, 21, 0.78)":"rgba(148, 163, 184, 0.55)",h.lineWidth=1,h.strokeRect(g+.5,C+.5,Math.max(1,D-1),Math.max(1,W-1))}h.fillStyle="#fb923c";const B=Math.max(2,Math.round(l));for(const m of e.doors){if(m.open)continue;const g=m.span===2?2:1,C=m.x+(m.orientation==="h"?1:0),D=m.y+(m.orientation==="v"?1:0);if(!(s[m.y*r+m.x]===1||g===2&&s[D*r+C]===1))continue;const L=m.orientation==="h"?Math.max(B,Math.round(l*g)):B,z=m.orientation==="v"?Math.max(B,Math.round(l*g)):B;h.fillRect(Math.round(m.x*l),Math.round(m.y*l),L,z)}h.fillStyle="#4ade80";for(const m of e.props)m.looted||!e.rooms.find(C=>C.id===m.roomId)?.explored||h.fillRect(Math.round(m.x*l),Math.round(m.y*l),3,3);for(const m of e.lootDrops)e.rooms.find(C=>C.id===m.roomId)?.explored&&h.fillRect(Math.round(m.x*l),Math.round(m.y*l),3,3);const k=e.rooms.find(m=>e.exitTile.x>=m.x&&e.exitTile.x<m.x+m.width&&e.exitTile.y>=m.y&&e.exitTile.y<m.y+m.height),v=s[e.exitTile.y*r+e.exitTile.x]===1;if(k?k.explored:v){const m=Math.max(4,Math.round(l+1)),g=Math.round(e.exitTile.x*l),C=Math.round(e.exitTile.y*l);h.fillStyle="#38bdf8",h.fillRect(g,C,m,m),h.strokeStyle="#f8fafc",h.lineWidth=1,h.strokeRect(g+.5,C+.5,Math.max(1,m-1),Math.max(1,m-1))}for(const m of this.minimapRooms)m.style.display="none";for(const m of this.minimapMarkers)m.style.display="none";this.minimapStairs.style.display="none"}else{let r=0;for(const v of e.rooms){if(!v.explored)continue;const m=this.acquireMinimapRoom(r++);m.style.display="block",m.style.left=`${Math.round(v.x*l)}px`,m.style.top=`${Math.round(v.y*l)}px`,m.style.width=`${Math.max(3,Math.round(v.width*l))}px`,m.style.height=`${Math.max(3,Math.round(v.height*l))}px`,m.style.border=v.isBossRoom?"1px solid rgba(239, 68, 68, 0.85)":v.isTreasureVault?"1px solid rgba(250, 204, 21, 0.7)":"1px solid rgba(100, 116, 139, 0.55)",m.style.background=v.isBossRoom?"rgba(239, 68, 68, 0.42)":v.isTreasureVault?"rgba(250, 204, 21, 0.34)":v.cleared?"rgba(51, 65, 85, 0.85)":"rgba(71, 85, 105, 0.9)"}for(let v=r;v<this.minimapRooms.length;v++)this.minimapRooms[v].style.display="none";let f=0;for(const v of e.doors){if(v.open)continue;const m=v.span===2?2:1,g=v.x+(v.orientation==="h"?1:0),C=v.y+(v.orientation==="v"?1:0);if(!(s[v.y*e.gridWidth+v.x]===1||m===2&&s[C*e.gridWidth+g]===1))continue;const W=this.acquireMinimapMarker(f++);W.style.display="block",W.style.left=`${Math.round(v.x*l)}px`,W.style.top=`${Math.round(v.y*l)}px`,W.style.background="#fb923c"}for(const v of e.props){if(v.looted||!e.rooms.find(C=>C.id===v.roomId)?.explored)continue;const g=this.acquireMinimapMarker(f++);g.style.display="block",g.style.left=`${Math.round(v.x*l)}px`,g.style.top=`${Math.round(v.y*l)}px`,g.style.background="#4ade80"}for(const v of e.lootDrops){if(!e.rooms.find(C=>C.id===v.roomId)?.explored)continue;const g=this.acquireMinimapMarker(f++);g.style.display="block",g.style.left=`${Math.round(v.x*l)}px`,g.style.top=`${Math.round(v.y*l)}px`,g.style.background="#4ade80"}for(let v=f;v<this.minimapMarkers.length;v++)this.minimapMarkers[v].style.display="none";const B=e.rooms.find(v=>e.exitTile.x>=v.x&&e.exitTile.x<v.x+v.width&&e.exitTile.y>=v.y&&e.exitTile.y<v.y+v.height),k=s[e.exitTile.y*e.gridWidth+e.exitTile.x]===1;if(B?B.explored:k){this.minimapStairs.style.display="block",this.minimapStairs.style.left=`${Math.round(e.exitTile.x*l)}px`,this.minimapStairs.style.top=`${Math.round(e.exitTile.y*l)}px`;const v=Math.max(4,Math.round(l+1));this.minimapStairs.style.width=`${v}px`,this.minimapStairs.style.height=`${v}px`}else this.minimapStairs.style.display="none"}}let S=0;for(let d=0;d<t.length;d++){const h=t[d].hero,r=this.acquireMinimapHero(S++);r.display!=="block"&&(r.display="block",r.el.style.display="block");const f=`translate3d(${Math.round(h.x*l)-2}px, ${Math.round(h.y*l)-2}px, 0)`;r.transform!==f&&(r.transform=f,r.el.style.transform=f);const B=h.unconscious?"#ef4444":"#f8fafc";r.background!==B&&(r.background=B,r.el.style.background=B)}for(let d=S;d<this.minimapHeroes.length;d++){const h=this.minimapHeroes[d];h.display!=="none"&&(h.display="none",h.el.style.display="none")}}acquirePopupSlot(e){let t=this.popupPool[e];if(!t){const s=document.createElement("div");s.className="three-float-popup",this.popupsLayer.appendChild(s),t={el:s,display:"",className:"three-float-popup",text:"",color:"",fontSize:"",opacity:"",transform:""},this.popupPool.push(t)}return t}stepHpTrail(e,t,s,o){if(!o)return e.lastPct=t,e.trailPct=t,e.holdMs=0,t;if(t<e.lastPct-.05&&(e.holdMs=190),t>=e.trailPct)e.trailPct=t,e.holdMs=0;else if(s>0)if(e.holdMs>0)e.holdMs=Math.max(0,e.holdMs-s);else{const a=s/1e3,i=38+(e.trailPct-t)*2.1;e.trailPct=Math.max(t,e.trailPct-i*a)}return e.lastPct=t,e.trailPct}acquireBarSlot(e){let t=this.barPool[e];if(!t){const s=document.createElement("div");s.className="three-entity-hud";const o=document.createElement("span");o.className="three-affix-badge",o.style.display="none";const a=document.createElement("span");a.className="three-entity-badge",a.style.display="none";const n=document.createElement("div");n.className="three-minibar-track",n.style.position="relative",n.style.overflow="hidden";const i=document.createElement("div");i.className="three-minibar-trail",i.style.position="absolute",i.style.left="0",i.style.top="0",i.style.bottom="0",i.style.height="100%",i.style.width="100%",i.style.transformOrigin="left center",i.style.pointerEvents="none",i.style.background="linear-gradient(90deg, #fffbeb 0%, #fbbf24 100%)",i.style.opacity="0.9",i.style.zIndex="0";const l=document.createElement("div");l.className="three-minibar-fill",l.style.position="relative",l.style.zIndex="1",l.style.width="100%",l.style.transformOrigin="left center",n.append(i,l);const p=document.createElement("div");p.className="three-minibar-track spirit";const y=document.createElement("div");y.className="three-minibar-fill spirit",y.style.width="100%",y.style.transformOrigin="left center",p.appendChild(y),s.append(o,a,n,p),this.barsLayer.appendChild(s),t={root:s,affixPill:o,badge:a,hpTrack:n,hpTrail:i,hpFill:l,spTrack:p,spFill:y,rootDisplay:"",rootTransform:"",affixDisplay:"none",affixText:"",affixColor:"",affixBg:"",badgeDisplay:"none",badgeText:"",badgeColor:"",hpTrackDisplay:"",hpTrackWidth:-1,hpTrailTransform:"",hpFillTransform:"",hpFillBg:"",spTrackDisplay:"",spTrackWidth:-1,spFillTransform:""},this.barPool.push(t)}return t}acquireMinimapRoom(e){let t=this.minimapRooms[e];return t||(t=document.createElement("div"),t.className="three-minimap-room",this.minimapInner.insertBefore(t,this.minimapStairs),this.minimapRooms.push(t)),t}acquireMinimapMarker(e){let t=this.minimapMarkers[e];return t||(t=document.createElement("div"),t.className="three-minimap-marker",this.minimapInner.insertBefore(t,this.minimapStairs),this.minimapMarkers.push(t)),t}acquireMinimapHero(e){let t=this.minimapHeroes[e];if(!t){const s=document.createElement("div");s.className="three-minimap-hero",s.style.left="0",s.style.top="0",this.minimapInner.appendChild(s),t={el:s,display:"",transform:"",background:""},this.minimapHeroes.push(t)}return t}dispose(){this.activePopups.length=0,this.lastSpeechBubbleId=null,this.speechDisplay="none",this.speechOpacity="",this.speechTransform="",this.speechTailTransform="",this.bossBannerDisplay="none",this.bossIntroDisplay="none",this.minimapDisplay="none",this.minimapCompact=null,this.hasMinimapLayout=!1,this.bossIntroState=null,this.announcedBossIds.clear(),this.lastBossIntroDungeonKey="",this.bossHpTrail=null,this.entityHpTrails.clear(),this.overlayRoot.parentElement&&this.overlayRoot.parentElement.removeChild(this.overlayRoot),this.popupPool.length=0,this.barPool.length=0,this.overworldLabelPool.length=0,this.minimapRooms.length=0,this.minimapMarkers.length=0,this.minimapHeroes.length=0}}const Q=4,ae=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,ot=`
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
`,at=`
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
`,it=`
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
`,lt=`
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
`;function rt(){const c=new ze;return c.setAttribute("position",new Se([-1,-1,0,3,-1,0,-1,3,0],3)),c.setAttribute("uv",new Se([0,0,2,0,0,2],2)),c}class _{enabled=!0;minScale=.75;scale=1;ewmaMs=14;highStreak=0;lowStreak=0;cooldownFrames=0;static STEP=.05;static HIGH_MS=18.5;static LOW_MS=13.5;static DOWN_STREAK=12;static UP_STREAK=45;static COOLDOWN=24;setConfig(e,t){this.enabled=e,this.minScale=Math.max(.5,Math.min(1,t)),this.enabled?this.scale<this.minScale&&(this.scale=this.minScale):(this.scale=1,this.highStreak=0,this.lowStreak=0)}reset(){this.scale=1,this.ewmaMs=14,this.highStreak=0,this.lowStreak=0,this.cooldownFrames=0}getScale(){return this.enabled?this.scale:1}getEwmaMs(){return this.ewmaMs}recordFrameMs(e){if(!this.enabled)return 1;if(!Number.isFinite(e)||e<=0)return this.scale;const t=Math.max(4,Math.min(66,e));if(this.ewmaMs=this.ewmaMs*.85+t*.15,this.cooldownFrames>0)return this.cooldownFrames-=1,this.scale;if(this.ewmaMs>_.HIGH_MS){if(this.highStreak+=1,this.lowStreak=0,this.highStreak>=_.DOWN_STREAK&&this.scale>this.minScale+1e-4){const s=Math.max(this.minScale,Math.round((this.scale-_.STEP)*20)/20);this.scale=s,this.highStreak=0,this.cooldownFrames=_.COOLDOWN}}else if(this.ewmaMs<_.LOW_MS){if(this.lowStreak+=1,this.highStreak=0,this.lowStreak>=_.UP_STREAK&&this.scale<.999){const s=Math.min(1,Math.round((this.scale+_.STEP)*20)/20);this.scale=s,this.lowStreak=0,this.cooldownFrames=_.COOLDOWN}}else this.highStreak=Math.max(0,this.highStreak-1),this.lowStreak=Math.max(0,this.lowStreak-1);return this.scale}}class Bt{webgl=null;scene=null;camera=null;sceneTarget=null;bloomTargets=[];useR11G11B10=!1;fsGeo=null;fsCamera=null;fsScene=null;fsQuad=null;prefilterMat=null;downsampleMat=null;upsampleMat=null;compositeMat=null;timerExt=null;pendingQueries=[];framesSinceGpuSample=999;drs=new _;width=1;height=1;pixelRatio=1;desiredSamples=2;activeSamples=0;available=!1;enabledByPreset=!0;halfRes=!1;bloomOverride=null;viewMode="dungeon";activeStrength=.42;activeRadius=.38;activeThreshold=1.08;tmpUvScale=new N(1,1);tmpUvMin=new N(0,0);tmpUvMax=new N(1,1);mipW=new Int32Array(Q);mipH=new Int32Array(Q);constructor(e,t,s,o,a,n){this.initPipeline(e,t,s,o,a,n)}getEffectiveSamples(e,t){if(!e.capabilities?.isWebGL2||t<=0)return 0;const s=e.capabilities.maxSamples||0;return Math.min(t,s)}createSceneTarget(e,t,s,o){const a=this.getEffectiveSamples(e,o),n={type:Te,format:fe,minFilter:$,magFilter:$,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1,samples:a};try{const i=new ce(t,s,n);return i.texture.name="Torchmarch.PostHDR",this.activeSamples=a,i}catch{if(a>0)try{const i=new ce(t,s,{...n,samples:0});return i.texture.name="Torchmarch.PostHDR_Fallback",this.activeSamples=0,i}catch{return null}return null}}createBloomMipTargets(e,t,s){let o=!1;try{e.capabilities?.isWebGL2&&e.extensions?.get("EXT_color_buffer_float")&&(o=!0)}catch{o=!1}const a=n=>{const i=[];let l=Math.max(1,Math.floor(t*.5)),p=Math.max(1,Math.floor(s*.5));for(let y=0;y<Q;y++){const x=n?{format:Ae,type:Ue,minFilter:$,magFilter:$,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1,samples:0}:{format:fe,type:Te,minFilter:$,magFilter:$,generateMipmaps:!1,depthBuffer:!1,stencilBuffer:!1,samples:0},w=new ce(l,p,x);w.texture.name=`Torchmarch.BloomMip${y}`,i.push(w),l=Math.max(1,Math.floor(l*.5)),p=Math.max(1,Math.floor(p*.5))}return i};if(o)try{const n=a(!0);return this.useR11G11B10=!0,n}catch{this.useR11G11B10=!1}return this.useR11G11B10=!1,a(!1)}initPipeline(e,t,s,o,a,n){this.dispose(),this.webgl=e,this.scene=t,this.camera=s,this.width=Math.max(1,Math.floor(o)),this.height=Math.max(1,Math.floor(a)),this.pixelRatio=Math.max(.5,n);const i=Math.max(1,Math.floor(this.width*this.pixelRatio)),l=Math.max(1,Math.floor(this.height*this.pixelRatio)),p=this.createSceneTarget(e,i,l,this.desiredSamples);if(!p){this.available=!1;return}try{const y=this.createBloomMipTargets(e,i,l),x=rt(),w=new ke(-1,1,1,-1,0,1),R=new Ne,E=new j({uniforms:{tSource:{value:null},uTexelSize:{value:new N(1/i,1/l)},uUvScale:{value:new N(1,1)},uUvMin:{value:new N(0,0)},uUvMax:{value:new N(1,1)},uThreshold:{value:this.activeThreshold}},vertexShader:ae,fragmentShader:ot,depthTest:!1,depthWrite:!1,blending:me,toneMapped:!1}),M=new j({uniforms:{tSource:{value:null},uTexelSize:{value:new N(1,1)},uUvScale:{value:new N(1,1)},uUvMin:{value:new N(0,0)},uUvMax:{value:new N(1,1)}},vertexShader:ae,fragmentShader:at,depthTest:!1,depthWrite:!1,blending:me,toneMapped:!1}),u=new j({uniforms:{tSource:{value:null},uTexelSize:{value:new N(1,1)},uUvScale:{value:new N(1,1)},uUvMin:{value:new N(0,0)},uUvMax:{value:new N(1,1)},uSpread:{value:1},uWeight:{value:.68}},vertexShader:ae,fragmentShader:it,depthTest:!1,depthWrite:!1,transparent:!0,blending:Fe,toneMapped:!1}),T=new j({uniforms:{tScene:{value:p.texture},tBloom:{value:y[0].texture},uSceneUvScale:{value:new N(1,1)},uSceneUvMin:{value:new N(0,0)},uSceneUvMax:{value:new N(1,1)},uBloomUvScale:{value:new N(1,1)},uBloomUvMin:{value:new N(0,0)},uBloomUvMax:{value:new N(1,1)},uBloomStrength:{value:this.activeStrength},uToneMappingExposure:{value:e.toneMappingExposure??1}},vertexShader:ae,fragmentShader:lt,depthTest:!1,depthWrite:!1,blending:me,toneMapped:!1}),P=new Oe(x,T);P.frustumCulled=!1,R.add(P),this.sceneTarget=p,this.bloomTargets=y,this.fsGeo=x,this.fsCamera=w,this.fsScene=R,this.fsQuad=P,this.prefilterMat=E,this.downsampleMat=M,this.upsampleMat=u,this.compositeMat=T,this.available=!0,this.timerExt=null;try{if(e.capabilities?.isWebGL2){const d=e.getContext()?.getExtension("EXT_disjoint_timer_query_webgl2");d&&typeof d.TIME_ELAPSED_EXT=="number"&&typeof d.GPU_DISJOINT_EXT=="number"&&(this.timerExt=d)}}catch{this.timerExt=null}}catch{p.dispose(),this.dispose(),this.available=!1}}ensureSceneTargetSamples(){if(!this.webgl||!this.sceneTarget)return;const e=this.getEffectiveSamples(this.webgl,this.desiredSamples);if(e===this.activeSamples)return;const t=this.sceneTarget.width,s=this.sceneTarget.height,o=this.createSceneTarget(this.webgl,t,s,e);o&&(this.sceneTarget.dispose(),this.sceneTarget=o,this.compositeMat&&(this.compositeMat.uniforms.tScene.value=o.texture))}isBloomEnabled(){return this.viewMode==="map"?!1:(this.bloomOverride!==null?this.bloomOverride:this.enabledByPreset)&&this.activeStrength>1e-4}usesOffscreenTarget(){return!this.available||!this.sceneTarget?!1:this.isBloomEnabled()||this.activeSamples>0||this.drs.getScale()<.999}getSceneTarget(){return this.sceneTarget}getRenderScale(){return this.drs.getScale()}usesPackedBloomFormat(){return this.useR11G11B10}isActive(){return this.usesOffscreenTarget()}setBloomOverride(e){this.bloomOverride=e}recordFrameTime(e){this.framesSinceGpuSample+=1,(!this.timerExt||this.framesSinceGpuSample>30)&&this.drs.recordFrameMs(e)}applyPreset(e){this.enabledByPreset=e.bloomEnabled,this.halfRes=e.bloomHalfRes,this.activeStrength=e.bloomStrength,this.activeRadius=e.bloomRadius,this.activeThreshold=e.bloomThreshold,this.desiredSamples=e.msaaSamples,this.drs.setConfig(e.drsEnabled,e.drsMinScale),this.ensureSceneTargetSamples()}configureForView(e,t){this.viewMode=e,this.enabledByPreset=t.bloomEnabled,this.halfRes=t.bloomHalfRes,this.desiredSamples=t.msaaSamples,this.drs.setConfig(t.drsEnabled,t.drsMinScale),this.ensureSceneTargetSamples();const s=t.bloomStrength>0?t.bloomStrength:.4;e==="map"?(this.activeStrength=0,this.activeRadius=.3,this.activeThreshold=Math.max(1.18,t.bloomThreshold+.08)):e==="overworld"?(this.activeStrength=s*.36,this.activeRadius=.3,this.activeThreshold=Math.max(1.18,t.bloomThreshold+.08)):(this.activeStrength=s,this.activeRadius=t.bloomRadius,this.activeThreshold=t.bloomThreshold)}resize(e,t,s){if(this.width=Math.max(1,Math.floor(e)),this.height=Math.max(1,Math.floor(t)),this.pixelRatio=Math.max(.5,s),!this.available||!this.sceneTarget)return;const o=Math.max(1,Math.floor(this.width*this.pixelRatio)),a=Math.max(1,Math.floor(this.height*this.pixelRatio));if(this.sceneTarget.width!==o||this.sceneTarget.height!==a){this.sceneTarget.setSize(o,a);let n=Math.max(1,Math.floor(o*.5)),i=Math.max(1,Math.floor(a*.5));for(let l=0;l<this.bloomTargets.length;l++)this.bloomTargets[l].setSize(n,i),n=Math.max(1,Math.floor(n*.5)),i=Math.max(1,Math.floor(i*.5))}}rebuild(e,t,s,o,a,n){this.initPipeline(e,t,s,o,a,n)}pollGpuTimerQueries(){if(!this.timerExt||!this.webgl||this.pendingQueries.length===0)return;const e=this.webgl.getContext();if(!e)return;const t=!!e.getParameter(this.timerExt.GPU_DISJOINT_EXT);for(;this.pendingQueries.length>0;){const s=this.pendingQueries[0];if(!!!e.getQueryParameter(s,e.QUERY_RESULT_AVAILABLE))break;if(this.pendingQueries.shift(),!t){const a=Number(e.getQueryParameter(s,e.QUERY_RESULT));Number.isFinite(a)&&a>0&&(this.framesSinceGpuSample=0,this.drs.recordFrameMs(a/1e6))}e.deleteQuery(s)}}beginGpuTimerQuery(){if(!this.timerExt||!this.webgl||this.pendingQueries.length>=3)return null;const e=this.webgl.getContext();if(!e)return null;try{const t=e.createQuery();return t?(e.beginQuery(this.timerExt.TIME_ELAPSED_EXT,t),t):null}catch{return null}}endGpuTimerQuery(e){if(!e||!this.timerExt||!this.webgl)return;const t=this.webgl.getContext();if(t)try{t.endQuery(this.timerExt.TIME_ELAPSED_EXT),this.pendingQueries.push(e)}catch{t.deleteQuery(e)}}setTargetSubRect(e,t,s){e.viewport.set(0,0,t,s),e.scissor.set(0,0,t,s),e.scissorTest=t<e.width||s<e.height}computeSubRectUvs(e,t,s,o,a,n,i){const l=s/Math.max(1,e),p=o/Math.max(1,t),y=.5/Math.max(1,e),x=.5/Math.max(1,t);a.set(l,p),n.set(Math.min(y,l*.5),Math.min(x,p*.5)),i.set(Math.max(n.x,l-y),Math.max(n.y,p-x))}render(){if(!this.usesOffscreenTarget()||!this.webgl||!this.scene||!this.camera||!this.sceneTarget||!this.fsScene||!this.fsCamera||!this.fsQuad||!this.prefilterMat||!this.downsampleMat||!this.upsampleMat||!this.compositeMat)return!1;const e=this.webgl,t=this.sceneTarget,s=e.getRenderTarget(),o=e.autoClear;this.pollGpuTimerQueries();const a=this.beginGpuTimerQuery();try{const n=this.drs.getScale(),i=t.width,l=t.height,p=Math.max(1,Math.min(i,Math.round(i*n))),y=Math.max(1,Math.min(l,Math.round(l*n)));this.setTargetSubRect(t,p,y),e.autoClear=!0,e.setRenderTarget(t),e.render(this.scene,this.camera);const x=this.isBloomEnabled()&&this.bloomTargets.length===Q;let w=1,R=1;if(x){e.autoClear=!1;const M=this.halfRes?Math.min(n,.85):n,u=this.mipW,T=this.mipH;for(let d=0;d<Q;d++){const h=this.bloomTargets[d];u[d]=Math.max(1,Math.min(h.width,Math.round(h.width*M))),T[d]=Math.max(1,Math.min(h.height,Math.round(h.height*M)))}w=u[0],R=T[0];const P=this.bloomTargets[0];this.computeSubRectUvs(i,l,p,y,this.prefilterMat.uniforms.uUvScale.value,this.prefilterMat.uniforms.uUvMin.value,this.prefilterMat.uniforms.uUvMax.value),this.prefilterMat.uniforms.tSource.value=t.texture,this.prefilterMat.uniforms.uTexelSize.value.set(1/i,1/l),this.prefilterMat.uniforms.uThreshold.value=this.activeThreshold,this.setTargetSubRect(P,w,R),this.fsQuad.material=this.prefilterMat,e.setRenderTarget(P),e.render(this.fsScene,this.fsCamera),this.fsQuad.material=this.downsampleMat;for(let d=1;d<Q;d++){const h=this.bloomTargets[d-1],r=this.bloomTargets[d];this.computeSubRectUvs(h.width,h.height,u[d-1],T[d-1],this.downsampleMat.uniforms.uUvScale.value,this.downsampleMat.uniforms.uUvMin.value,this.downsampleMat.uniforms.uUvMax.value),this.downsampleMat.uniforms.tSource.value=h.texture,this.downsampleMat.uniforms.uTexelSize.value.set(1/h.width,1/h.height),this.setTargetSubRect(r,u[d],T[d]),e.setRenderTarget(r),e.render(this.fsScene,this.fsCamera)}this.fsQuad.material=this.upsampleMat;const S=.8+this.activeRadius*1.1;this.upsampleMat.uniforms.uSpread.value=S,this.upsampleMat.uniforms.uWeight.value=.68;for(let d=Q-1;d>=1;d--){const h=this.bloomTargets[d],r=this.bloomTargets[d-1];this.computeSubRectUvs(h.width,h.height,u[d],T[d],this.upsampleMat.uniforms.uUvScale.value,this.upsampleMat.uniforms.uUvMin.value,this.upsampleMat.uniforms.uUvMax.value),this.upsampleMat.uniforms.tSource.value=h.texture,this.upsampleMat.uniforms.uTexelSize.value.set(1/h.width,1/h.height),this.setTargetSubRect(r,u[d-1],T[d-1]),e.setRenderTarget(r),e.render(this.fsScene,this.fsCamera)}}const E=this.compositeMat.uniforms;if(E.tScene.value=t.texture,this.computeSubRectUvs(i,l,p,y,E.uSceneUvScale.value,E.uSceneUvMin.value,E.uSceneUvMax.value),x){const M=this.bloomTargets[0];E.tBloom.value=M.texture,this.computeSubRectUvs(M.width,M.height,w,R,E.uBloomUvScale.value,E.uBloomUvMin.value,E.uBloomUvMax.value),E.uBloomStrength.value=this.activeStrength}else E.uBloomStrength.value=0,this.tmpUvScale.set(1,1),this.tmpUvMin.set(0,0),this.tmpUvMax.set(1,1),E.uBloomUvScale.value.copy(this.tmpUvScale),E.uBloomUvMin.value.copy(this.tmpUvMin),E.uBloomUvMax.value.copy(this.tmpUvMax);return E.uToneMappingExposure.value=e.toneMappingExposure??1,e.autoClear=!1,this.fsQuad.material=this.compositeMat,e.setRenderTarget(null),e.render(this.fsScene,this.fsCamera),!0}catch{return!1}finally{this.endGpuTimerQuery(a),e.autoClear=o,e.setRenderTarget(s)}}dispose(){if(this.webgl&&this.pendingQueries.length>0){const e=this.webgl.getContext();if(e)for(const t of this.pendingQueries)try{e.deleteQuery(t)}catch{}}this.pendingQueries.length=0,this.timerExt=null,this.sceneTarget?.dispose();for(const e of this.bloomTargets)e.dispose();this.bloomTargets.length=0,this.prefilterMat?.dispose(),this.downsampleMat?.dispose(),this.upsampleMat?.dispose(),this.compositeMat?.dispose(),this.fsGeo?.dispose(),this.sceneTarget=null,this.prefilterMat=null,this.downsampleMat=null,this.upsampleMat=null,this.compositeMat=null,this.fsGeo=null,this.fsCamera=null,this.fsScene=null,this.fsQuad=null,this.webgl=null,this.scene=null,this.camera=null,this.activeSamples=0,this.available=!1}}class kt{geometries=new Map;materials=new Map;textures=new Map;hitFlashMat=null;stealthMat=null;frozenMat=null;contactShadowMat=null;charInkMat=null;box(e,t,s){const o=`box:${e.toFixed(4)}:${t.toFixed(4)}:${s.toFixed(4)}`;let a=this.geometries.get(o);return a||(a=new _e(e,t,s),this.geometries.set(o,a)),a}sphere(e,t=10,s=8){const o=`sph:${e.toFixed(4)}:${t}:${s}`;let a=this.geometries.get(o);return a||(a=new Le(e,t,s),this.geometries.set(o,a)),a}cylinder(e,t,s,o=10,a=!1){const n=`cyl:${e.toFixed(4)}:${t.toFixed(4)}:${s.toFixed(4)}:${o}:${a?1:0}`;let i=this.geometries.get(n);return i||(i=new $e(e,t,s,o,1,a),this.geometries.set(n,i)),i}cone(e,t,s=8){const o=`cone:${e.toFixed(4)}:${t.toFixed(4)}:${s}`;let a=this.geometries.get(o);return a||(a=new je(e,t,s),this.geometries.set(o,a)),a}torus(e,t,s=8,o=16,a=Math.PI*2){const n=`tor:${e.toFixed(4)}:${t.toFixed(4)}:${s}:${o}:${a.toFixed(4)}`;let i=this.geometries.get(n);return i||(i=new Ge(e,t,s,o,a),this.geometries.set(n,i)),i}dodecahedron(e,t=0){const s=`dod:${e.toFixed(4)}:${t}`;let o=this.geometries.get(s);return o||(o=new Ve(e,t),this.geometries.set(s,o)),o}octahedron(e,t=0){const s=`oct:${e.toFixed(4)}:${t}`;let o=this.geometries.get(s);return o||(o=new Xe(e,t),this.geometries.set(s,o)),o}icosahedron(e,t=0){const s=`ico:${e.toFixed(4)}:${t}`;let o=this.geometries.get(s);return o||(o=new Qe(e,t),this.geometries.set(s,o)),o}ring(e,t,s=24,o=0,a=Math.PI*2){const n=`ring:${e.toFixed(4)}:${t.toFixed(4)}:${s}:${o.toFixed(4)}:${a.toFixed(4)}`;let i=this.geometries.get(n);return i||(i=new Ye(e,t,s,1,o,a),this.geometries.set(n,i)),i}plane(e,t){const s=`plane:${e.toFixed(4)}:${t.toFixed(4)}`;let o=this.geometries.get(s);return o||(o=new Ze(e,t),this.geometries.set(s,o)),o}stdMat(e,t={}){const s=t.roughness??.72,o=t.metalness??.1,a=t.emissive??"",n=t.emissiveIntensity??0,i=t.opacity??1,l=t.transparent??i<1,p=t.depthWrite??!l,y=t.flatShading??!1,x=t.side??le,w=t.map?t.map.uuid:"",R=t.bumpMap?t.bumpMap.uuid:"",E=t.bumpScale??.02,M=t.creatureMatte?1:0,u=`std:${e}:${s}:${o}:${a}:${n}:${i}:${l}:${p}:${y}:${x}:${w}:${R}:${E}:${M}`;let T=this.materials.get(u);return T||(T=new te({color:e,roughness:s,metalness:o,emissive:a?new I(a):new I(0),emissiveIntensity:a?n:0,opacity:i,transparent:l,depthWrite:p,flatShading:y,side:x,...t.map?{map:t.map}:{},...t.bumpMap?{bumpMap:t.bumpMap,bumpScale:E}:{}}),t.creatureMatte&&(T.envMapIntensity=.54,T.userData.creatureMatte=!0,T.customProgramCacheKey=()=>"torchmarch_creature_matte_v2",T.onBeforeCompile=P=>{P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
              varying vec3 vTmCreaturePos;
              varying vec3 vTmCreatureWorldPos;
              varying vec3 vTmCreatureWorldNormal;`).replace("#include <project_vertex>",`#include <project_vertex>
              vTmCreaturePos = position;
              vTmCreatureWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
              vTmCreatureWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
              varying vec3 vTmCreaturePos;
              varying vec3 vTmCreatureWorldPos;
              varying vec3 vTmCreatureWorldNormal;`).replace("#include <color_fragment>",`#include <color_fragment>
              float tmBrushA = sin(vTmCreaturePos.x * 46.0 + vTmCreaturePos.y * 34.0 + vTmCreaturePos.z * 41.0);
              float tmBrushB = cos(vTmCreaturePos.y * 58.0 - vTmCreaturePos.x * 29.0 + vTmCreaturePos.z * 37.0);
              float tmGrain = 0.95 + 0.05 * (tmBrushA * tmBrushB);
              float tmHemi = mix(0.88, 1.06, clamp(vTmCreatureWorldNormal.y * 0.5 + 0.5, 0.0, 1.0));
              float tmFootAo = mix(0.86, 1.0, smoothstep(0.0, 0.22, max(0.0, vTmCreatureWorldPos.y)));
              diffuseColor.rgb *= tmGrain * tmHemi * tmFootAo;`)}),this.materials.set(u,T)),T}basicMat(e,t={}){const s=t.opacity??1,o=t.transparent??s<1,a=t.depthWrite??!o,n=t.side??le,i=`bas:${e}:${s}:${o}:${a}:${n}`;let l=this.materials.get(i);return l||(l=new ie({color:e,opacity:s,transparent:o,depthWrite:a,side:n}),this.materials.set(i,l)),l}getHitFlashMaterial(e,t="tint"){if(e){const s=`special:hit_flash:${t}:${e.uuid}`;let o=this.materials.get(s);if(!o){o=e.clone();const a=t==="peak";o.color.lerp(new I(a?"#fff1f2":"#ef4444"),a?.56:.42),o.emissive=new I(a?"#fb7185":"#dc2626"),o.emissiveIntensity=a?.65:.36,o.roughness=Math.min(e.roughness,a?.42:.55),o.needsUpdate=!0,this.materials.set(s,o)}return o}return this.hitFlashMat||(this.hitFlashMat=new te({color:"#ff3b30",emissive:new I("#ef4444"),emissiveIntensity:.72,roughness:.35,metalness:.05}),this.materials.set("special:hit_flash",this.hitFlashMat)),this.hitFlashMat}getStealthMaterial(e){if(e){const t=`special:stealth:${e.uuid}`;let s=this.materials.get(t);return s||(s=e.clone(),s.transparent=!0,s.opacity=Math.min(e.opacity,.42),s.depthWrite=!1,s.needsUpdate=!0,this.materials.set(t,s)),s}return this.stealthMat||(this.stealthMat=new te({color:"#94a3b8",roughness:.72,metalness:.1,transparent:!0,opacity:.42,depthWrite:!1}),this.materials.set("special:stealth",this.stealthMat)),this.stealthMat}getFrozenMaterial(e){if(e){const t=`special:frozen:${e.uuid}`;let s=this.materials.get(t);return s||(s=e.clone(),s.color=e.color.clone().lerp(new I("#7dd3fc"),.55),s.emissive=new I("#0284c7"),s.emissiveIntensity=Math.max(s.emissiveIntensity,.36),s.roughness=.16,s.metalness=.25,s.needsUpdate=!0,this.materials.set(t,s)),s}return this.frozenMat||(this.frozenMat=new te({color:"#7dd3fc",emissive:new I("#0284c7"),emissiveIntensity:.42,roughness:.16,metalness:.25}),this.materials.set("special:frozen",this.frozenMat)),this.frozenMat}getEnragedMaterial(e){if(e){const t=`special:enraged:${e.uuid}`;let s=this.materials.get(t);return s||(s=e.clone(),s.color=e.color.clone().lerp(new I("#ef4444"),.36),s.emissive=new I("#dc2626"),s.emissiveIntensity=Math.max(s.emissiveIntensity,.56),s.needsUpdate=!0,this.materials.set(t,s)),s}return this.stdMat("#ef4444",{emissive:"#dc2626",emissiveIntensity:.62})}getWarningMaterial(e,t="#f59e0b"){if(e){const s=`special:warn:${t}:${e.uuid}`;let o=this.materials.get(s);if(!o){o=e.clone();const a=new I(t);o.color=e.color.clone().lerp(a,.25),o.emissive=a,o.emissiveIntensity=Math.max(o.emissiveIntensity,.48),o.needsUpdate=!0,this.materials.set(s,o)}return o}return this.stdMat(t,{emissive:t,emissiveIntensity:.55})}getContactShadowTexture(){const e=this.textures.get("contact_shadow");if(e)return e;if(typeof document>"u"){const a=new Uint8Array([0,0,0,96]),n=new ve(a,1,1);return n.needsUpdate=!0,this.textures.set("contact_shadow",n),n}const t=document.createElement("canvas");t.width=64,t.height=64;const s=t.getContext("2d");if(s){const a=s.createRadialGradient(32,32,4,32,32,30);a.addColorStop(0,"rgba(6, 8, 12, 0.56)"),a.addColorStop(.55,"rgba(6, 8, 12, 0.28)"),a.addColorStop(1,"rgba(6, 8, 12, 0)"),s.fillStyle=a,s.fillRect(0,0,64,64)}const o=new De(t);return o.colorSpace=Pe,o.needsUpdate=!0,this.textures.set("contact_shadow",o),o}getContactShadowMaterial(){return this.contactShadowMat||(this.contactShadowMat=new ie({map:this.getContactShadowTexture(),transparent:!0,depthWrite:!1}),this.materials.set("special:contact_shadow",this.contactShadowMat)),this.contactShadowMat}getCharacterInkMaterial(){return this.charInkMat||(this.charInkMat=new ie({color:"#05070c",side:We}),this.materials.set("special:char_ink",this.charInkMat)),this.charInkMat}getGeometryCount(){return this.geometries.size}dispose(){for(const e of this.geometries.values())e.dispose();for(const e of this.materials.values())e.dispose();for(const e of this.textures.values())e.dispose();this.geometries.clear(),this.materials.clear(),this.textures.clear(),this.hitFlashMat=null,this.stealthMat=null,this.frozenMat=null,this.contactShadowMat=null,this.charInkMat=null}}export{G as C,kt as T,xt as a,bt as b,gt as c,yt as d,q as e,wt as f,ft as g,Mt as h,St as i,Ct as j,Tt as k,vt as l,Je as m,ht as n,Bt as o,Et as p,pt as q,mt as r,Ce as s,qe as t,ut as u,dt as w};
