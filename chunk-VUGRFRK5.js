import{c as B,g as R,n as q,x as H}from"./chunk-KW4UYTCT.js";import{b as W}from"./chunk-IZ5P3QK4.js";import{E as $,Fa as U,Ga as j,V as z,W as F,Z as N,sb as A}from"./chunk-2ODOFKDM.js";import{p as C,w as I}from"./chunk-VRWXVGPC.js";import"./chunk-6SMCYHYL.js";import{Ac as P,Bc as V,Gb as x,Hb as u,Jb as b,Kb as M,Lb as w,Nb as n,Ob as r,W as y,Xa as m,Zb as T,_ as g,cc as h,fb as S,fc as l,ga as p,ha as d,k as v,lb as E,uc as t,vc as D,wc as f,z as _,zc as k}from"./chunk-NQQGSVZT.js";import"./chunk-NCEQPEJE.js";var L=(()=>{class o{constructor(e,i){this.http=e,this.router=i,this.apiUrl="/api/mixer/status",this.playqueueApiUrl="/api/playqueue",this.authRedirectUrl="/api/login"}getMixerData(){let e={playdetected:17682327048144684e-7,playing:1,statuses:[{elapsed_time:52.97598958015442,fade_duration:0,file_duration:3592.941625,filename:"/Volumes/Caribou/Scorpio//02 - Muziek/beste106_2025_heruitzending/best106_2025_part_09.wav",name:"Channel0",playing:0,remaining_time:null,start_time:null,stop:1,stop_time:17682325959756398e-7,volume:1},{elapsed_time:108.63721370697021,fade_duration:0,file_duration:3604.289875,filename:"/Volumes/Caribou/Scorpio//02 - Muziek/beste106_2025_heruitzending/best106_2025_part_10.wav",name:"Channel1",playing:1,remaining_time:3495.6526612930297,start_time:176823259617722e-5,stop:0,stop_time:17682324700087655e-7,volume:1},{elapsed_time:31.012502908706665,fade_duration:0,file_duration:3594.198521,filename:"/Volumes/Caribou/Scorpio//02 - Muziek/beste106_2025_heruitzending/best106_2025_part_08.wav",name:"Channel2",playing:0,remaining_time:null,start_time:null,stop:1,stop_time:17682325007144341e-7,volume:1},{elapsed_time:41.865538120269775,fade_duration:0,file_duration:3592.941625,filename:"/Volumes/Caribou/Scorpio//02 - Muziek/beste106_2025_heruitzending/best106_2025_part_09.wav",name:"Channel3",playing:0,remaining_time:null,start_time:null,stop:1,stop_time:17682325428188746e-7,volume:1}]};return this.http.get(this.apiUrl).pipe(_(i=>this.handleError(i)))}playNext(){return this.http.get(`${this.playqueueApiUrl}/next`).pipe(_(e=>this.handleError(e)))}cueToPoint(e){let i={cue_point:e};return this.http.post(`${this.playqueueApiUrl}/cue`,i).pipe(_(a=>this.handleError(a)))}handleError(e){return e.status===401&&(console.warn("Unauthorized (401) - Redirecting to login..."),window.location.href=this.authRedirectUrl),v(()=>new Error(e.message))}static{this.\u0275fac=function(i){return new(i||o)(g(C),g(I))}}static{this.\u0275prov=y({token:o,factory:o.\u0275fac,providedIn:"root"})}}return o})();function K(o,c){if(o&1&&t(0),o&2){let e=l().$implicit;f(`
                          `,e.filename,`
                        `)}}function Q(o,c){if(o&1&&t(0),o&2){let e=l().$implicit,i=l(2);f(`
                          `,i.formatTime(e.elapsed_time),`
                        `)}}function X(o,c){if(o&1&&t(0),o&2){let e=l().$implicit,i=l(2);f(`
                          `,i.formatTime(e.remaining_time),`
                        `)}}function Y(o,c){if(o&1&&(t(0,`
                    `),n(1,"tr"),t(2,`
                      `),n(3,"th",9),t(4),r(),t(5,`
                      `),n(6,"td"),t(7,`
                        `),x(8,K,1,1),r(),t(9,`
                      `),n(10,"td"),t(11,`
                        `),x(12,Q,1,1),r(),t(13,`
                      `),n(14,"td"),t(15,`
                        `),x(16,X,1,1),r(),t(17,`
                    `),r(),t(18,`
                  `)),o&2){let e=c.$implicit,i=c.$index;m(4),D(i+1),m(4),u(e.playing==1?8:-1),m(4),u(e.playing==1?12:-1),m(4),u(e.playing==1?16:-1)}}function Z(o,c){if(o&1){let e=T();n(0,"div")(1,"c-row"),t(2,`
      `),n(3,"c-col",0),t(4,`
        `),n(5,"c-card",1),t(6,`
          `),n(7,"c-card-header"),t(8,`
            `),t(9,`
            `),n(10,"div",2),t(11,`
              `),n(12,"button",3),h("click",function(){p(e);let a=l();return d(a.playNext())}),t(13,`
                Next
              `),r(),t(14,`
              `),n(15,"div",4),t(16,`
                `),n(17,"input",5),V("ngModelChange",function(a){p(e);let s=l();return P(s.cuePoint,a)||(s.cuePoint=a),d(a)}),h("keyup.enter",function(){p(e);let a=l();return d(a.cueToPoint())}),r(),t(18,`
                `),n(19,"button",3),h("click",function(){p(e);let a=l();return d(a.cueToPoint())}),t(20,`
                  Cue
                `),r(),t(21,`
              `),r(),t(22,`
            `),r(),t(23,`
          `),r(),t(24,`
          `),n(25,"c-card-body"),t(26,`
            `),n(27,"app-docs-example",6),t(28,`
              `),n(29,"table",7),t(30,`
                `),n(31,"thead"),t(32,`
                  `),n(33,"tr"),t(34,`
                    `),n(35,"th",8),t(36,"#"),r(),t(37,`
                    `),n(38,"th",8),t(39,"Track"),r(),t(40,`
                    `),n(41,"th",8),t(42,"Elapsed"),r(),t(43,`
                    `),n(44,"th",8),t(45,"Remaining"),r(),t(46,`
                  `),r(),t(47,`
                `),r(),t(48,`
                `),n(49,"tbody"),t(50,`
                  `),M(51,Y,19,4,null,null,b),r(),t(53,`
              `),r(),t(54,`
            `),r(),t(55,`
          `),r(),t(56,`
        `),r(),t(57,`
      `),r(),t(58,`
    `),r()()}if(o&2){let e=l();m(17),k("ngModel",e.cuePoint),m(34),w(e.mixerData.statuses)}}var de=(()=>{class o{constructor(e,i){this.http=e,this.mixerService=i,this.cuePoint=""}ngOnInit(){this.mixerService.getMixerData().subscribe({next:e=>{this.mixerData=e,this.cuePoint="",console.log("beire"),console.log(this.mixerData),console.log("pap")},error:e=>console.error("Error fetching logger data",e)})}formatTime(e){if(e===null)return"";let i=Math.floor(e/3600),a=Math.floor(e%3600/60),s=Math.floor(e%60);return i>0?`${i}:${a.toString().padStart(2,"0")}:${s.toString().padStart(2,"0")}`:`${a}:${s.toString().padStart(2,"0")}`}loadMixerData(){this.mixerService.getMixerData().subscribe({next:e=>{this.mixerData=e,console.log("Mixer data loaded:",this.mixerData)},error:e=>console.error("Error fetching mixer data",e)})}playNext(){this.mixerService.playNext().subscribe({next:e=>{console.log("Next track queued successfully",e),this.loadMixerData()},error:e=>{console.error("Error calling next:",e)}})}cueToPoint(){if(!this.cuePoint.trim()){console.warn("Please enter a cue point");return}this.mixerService.cueToPoint(this.cuePoint.trim()).subscribe({next:e=>{console.log("Cue successful",e),this.cuePoint="",this.loadMixerData()},error:e=>{console.error("Error calling cue:",e)}})}formatTime2(e){return""}static{this.\u0275fac=function(i){return new(i||o)(S(C),S(L))}}static{this.\u0275cmp=E({type:o,selectors:[["mixer-tables"]],decls:3,vars:1,consts:[["xs","12"],[1,"mb-4"],[1,"d-flex","justify-content-between","align-items-center"],["cButton","","color","primary",3,"click"],[1,"d-flex","align-items-center","gap-2"],["type","text","cFormControl","","placeholder","Enter cue point (e.g., 58:00)",2,"width","200px",3,"ngModelChange","keyup.enter","ngModel"],["href","components/table/mixer"],["cTable",""],["scope","col"],["scope","row"]],template:function(i,a){i&1&&(n(0,"h1"),t(1,"Mixer"),r(),x(2,Z,59,1,"div")),i&2&&(m(2),u(a.mixerData?2:-1))},dependencies:[$,H,B,R,q,j,U,z,N,F,W,A],encapsulation:2})}}return o})();export{de as MixerComponent};
