import{Mt as e,Nt as t,O as n,Qt as r,Xt as i,Zt as a,at as o,g as s,j as c,jt as l,l as u,n as d,ot as f,s as p,t as m,tn as h,vt as g,xt as _}from"./three.module-BDM8IASu.js";var v=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},y=new g(-1,1,1,-1,0,1),b=new class extends u{constructor(){super(),this.setAttribute(`position`,new n([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new n([0,2,0,0,2,0],2))}},x=class{constructor(e){this._mesh=new o(b,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,y)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},S={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},C={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new s(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},w=class e extends v{constructor(e,n=1,o,l){super(),this.strength=n,this.radius=o,this.threshold=l,this.resolution=e===void 0?new a(256,256):new a(e.x,e.y),this.clearColor=new s(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let u=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);this.renderTargetBright=new h(u,d,{type:c,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new h(u,d,{type:c,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new h(u,d,{type:c,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),u=Math.round(u/2),d=Math.round(d/2)}let p=C;this.highPassUniforms=i.clone(p.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new t({uniforms:this.highPassUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader}),this.separableBlurMaterials=[];let m=[6,10,14,18,22];u=Math.round(this.resolution.x/2),d=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(m[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new a(1/u,1/d),u=Math.round(u/2),d=Math.round(d/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let g=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=g,this.bloomTintColors=[new r(1,1,1),new r(1,1,1),new r(1,1,1),new r(1,1,1),new r(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=i.clone(S.uniforms),this.blendMaterial=new t({uniforms:this.copyUniforms,vertexShader:S.vertexShader,fragmentShader:S.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new s,this._oldClearAlpha=1,this._basic=new f,this._fsQuad=new x(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new a(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let n=[],r=e/3;for(let t=0;t<e;t++)n.push(.39894*Math.exp(-.5*t*t/(r*r))/r);let i=[],o=[];for(let t=1;t<e;t+=2){let r=n[t],a=t+1<e?n[t+1]:0,s=r+a;i.push((t*r+(t+1)*a)/s),o.push(s)}return new t({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new a(.5,.5)},direction:{value:new a(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:i},gaussianWeights:{value:o}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new t({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};w.BlurDirectionX=new a(1,0),w.BlurDirectionY=new a(0,1);var T={castelo:0,jogo:0},E=[2,1.5,1.25],D=class extends v{quadro;mat;constructor(e){super(),this.mat=new t({depthTest:!1,depthWrite:!1,uniforms:{tDiffuse:{value:null},uF:{value:e},uT:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
        uniform sampler2D tDiffuse; uniform float uF; uniform float uT; varying vec2 vUv;
        float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          // Teto de claridade: sem ele, uma luz encostada numa parede lavaria a tela inteira
          float m = max(c.r, max(c.g, c.b));
          if (m > 1.0) c *= (1.0 + .9 * (1.0 - exp(-(m - 1.0) / 1.6))) / m;
          vec2 p = (vUv - .5) * vec2(1.05, .95);
          c *= 1.0 - uF * smoothstep(.12, .62, dot(p, p) * 1.6);
          float g = h(gl_FragCoord.xy + uT) - .5;
          c = max(vec3(0.0), c + g * (.0009 + .018 * dot(c, vec3(.3,.59,.11))));
          gl_FragColor = vec4(c, 1.0);
        }`}),this.quadro=new x(this.mat)}render(e,t,n){this.mat.uniforms.tDiffuse.value=n.texture,this.mat.uniforms.uT.value=(this.mat.uniforms.uT.value+7.13)%97,e.setRenderTarget(t),this.quadro.render(e)}dispose(){this.mat.dispose(),this.quadro.dispose()}};function O(t,n={}){let{exposicao:r=1.15,brilho:i=.45,raio:u=.55,limiar:h=1,vinheta:g=.45,jogo:_=!1}=n,v=_?`jogo`:`castelo`,y=_?24:37,b;try{b=new d({canvas:t,antialias:!0,powerPreference:`high-performance`,outputBufferType:c})}catch{return null}b.debug.checkShaderErrors=!1,b.outputColorSpace=l,b.toneMapping=4,b.toneMappingExposure=r,b.shadowMap.enabled=!0;let x=new w(new a(256,256),i,u,h);b.setEffects([new D(g),x]);let S=[],C=[],O=e=>{e.shadow.mapSize.x<=1024||(e.shadow.mapSize.set(1024,1024),e.shadow.map?.dispose(),e.shadow.map=null)},A=()=>{let e=T[v];x.enabled=e<2,_&&e===1&&C.forEach(O),e===2&&C.forEach(e=>{e.shadow.intensity=0,e.shadow.autoUpdate=!1})};A();let j=!1,M=0,N=0,P=0,F=!1,I=performance.now(),L=null;return{r:b,dpr:()=>Math.min(E[T[v]],window.devicePixelRatio||1),nivel:()=>T[v],aoMudar:e=>void S.push(e),reflexos(t,n,r,i,a=.35){let c=new e,l=(e,t,n,r,i,a,l,u)=>{let d=new o(new p(a,l,u),new f({color:new s(e).multiplyScalar(t),side:2}));d.position.set(n,r,i),c.add(d)};l(r,.12,0,0,0,20,20,20),l(r,3,0,8,0,7,.2,7),l(r,4,5,3,-8,2,8,.2),l(i,5,-8,1,2,.2,4,3),l(i,4,8,0,4,.2,3,2);let u=new m(b);t.environment=u.fromScene(c,.03).texture,u.dispose(),c.traverse(e=>{let t=e;t.geometry?.dispose(),t.material?.dispose()}),L={luz:n,base:Math.max(.01,n.intensity),forca:a}},seguir:(e,t,n)=>void(L={luz:e,base:Math.max(.01,t),forca:n}),sombra(e,t,n,r=1024){let i=e.position.clone().sub(e.target.position).normalize();e.position.copy(t).addScaledVector(i,n*2.2),e.target.position.copy(t),e.target.updateMatrixWorld(),C.push(e),e.castShadow=T[v]<2,e.shadow.mapSize.set(r,r),_&&T[v]===1&&O(e);let a=e.shadow.camera;a.left=a.bottom=-n,a.right=a.top=n,a.near=.1,a.far=n*4.4,a.updateProjectionMatrix(),e.shadow.radius=3,e.shadow.normalBias=n*.006,e.shadow.bias=-4e-4},desenhar(e,t){if(j||(j=!0,k(b,e,t)),L&&(e.environmentIntensity=L.forca*L.luz.intensity/L.base),b.render(e,t),F||T[v]===2)return;let n=performance.now();if(M||=n+2500,n<M)return void(I=n);let r=n-I>1200;if(I=n,r){M=n,N=0;return}N++;let i=n-M;if(i<2500)return;let a=i/N,o=a>y;if(M=n,N=0,o){if(_&&P&&a>P*.93&&a>31.5&&a<35)return void(F=!0);P=a,T[v]++,M=0,A(),S.forEach(e=>e())}}}}function k(e,t,n){let r=[],i=[];t.traverse(e=>{!e.visible&&!e.isLight&&r.push(e),e.frustumCulled&&i.push(e)});for(let e of r)e.visible=!0;for(let e of i)e.frustumCulled=!1;e.render(t,n);for(let e of r)e.visible=!1;for(let e of i)e.frustumCulled=!0}function A(e,t,n,r){let i=new h(4,4,{type:c}),a=e.getRenderTarget();e.setRenderTarget(i);let o=e.compileAsync(t,n,r);return e.setRenderTarget(a),i.dispose(),o.catch(()=>void 0)}function j(e,t,n,r,i=5){let a=[];return t.traverse(e=>{e.material&&!r.has(e)&&a.push(e)}),()=>{let r=a.splice(0,i).filter(e=>e.parent);if(!r.length)return!a.length;let o=[];t.traverseVisible(e=>{e.isLight&&o.push(e)});let s=[],c=r.filter(e=>e.frustumCulled);for(let e of r){e.frustumCulled=!1;for(let t=e;t;t=t.parent)t.visible||(t.visible=!0,s.push(t))}for(let e of[...r,...o])e.layers.enable(30);let l=n.layers.mask;n.layers.set(30),e.render(t,n),n.layers.mask=l;for(let e of[...r,...o])e.layers.disable(30);for(let e of c)e.frustumCulled=!0;for(let e of s)e.visible=!1;return!a.length}}function M(e){e.traverse(e=>{let t=e;t.isMesh&&![t.material].flat().some(e=>e.transparent||e.isMeshBasicMaterial)&&(t.castShadow=!0)})}var N=(...e)=>e.forEach(e=>e.receiveShadow=!0);function P(e,n=.6){let r=new o(new _(e*2,e*2).rotateX(-Math.PI/2),new t({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,uniforms:{uF:{value:n}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying vec2 vUv; uniform float uF; void main(){ float d = length(vUv-.5)*2.0; float k = max(0.0, 1.0-d); gl_FragColor = vec4(0.0,0.0,0.0,k*k*(3.0-2.0*k)*uF); }`}));return r.position.y=.022,r.renderOrder=1,r}function F(e,t,n){let r=new s(t).multiplyScalar(n);e.onBeforeCompile=e=>{e.uniforms.uBorda={value:r},e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 uBorda;
void main() {`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        { float b = pow(1.0 - saturate(abs(dot(normal, normalize(vViewPosition)))), 3.0);
          reflectedLight.indirectSpecular += uBorda * b * irradiance; }`)},e.customProgramCacheKey=()=>`contorno`}var I=(e=1.5)=>`gl_FragColor.rgb = pow(max(gl_FragColor.rgb, vec3(0.0)), vec3(2.0)) * ${e.toFixed(2)};
#include <colorspace_fragment>`;export{F as a,M as c,j as i,N as l,P as n,O as o,k as r,A as s,I as t,x as u};