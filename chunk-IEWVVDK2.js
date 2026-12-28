import{b as U}from"./chunk-IZ5P3QK4.js";import{Fa as j,Ga as F,V as T,W as w,Z as y,sb as R}from"./chunk-2ODOFKDM.js";import{p as b,w as I}from"./chunk-VRWXVGPC.js";import"./chunk-6SMCYHYL.js";import{Gb as m,Hb as s,Jb as E,Kb as _,Lb as g,Nb as i,Ob as n,W as S,Xa as a,_ as h,fb as f,fc as c,k as u,lb as C,uc as e,vc as p,wc as x,xc as D,z as v}from"./chunk-NQQGSVZT.js";import"./chunk-NCEQPEJE.js";var $=(()=>{class r{constructor(t,o){this.http=t,this.router=o,this.apiUrl="/api/scheduler/status",this.authRedirectUrl="/api/login"}getSchedulerData(){return this.http.get(this.apiUrl).pipe(v(t=>this.handleError(t)))}handleError(t){return t.status===401&&(console.warn("Unauthorized (401) - Redirecting to login..."),window.location.href=this.authRedirectUrl),u(()=>new Error(t.message))}static{this.\u0275fac=function(o){return new(o||r)(h(b),h(I))}}static{this.\u0275prov=S({token:r,factory:r.\u0275fac,providedIn:"root"})}}return r})();function B(r,l){if(r&1&&e(0),r&2){let t=c().$implicit;x(`
                          `,t.event.fichero,`
                        `)}}function k(r,l){if(r&1&&e(0),r&2){let t=c().$implicit;D(`
                          `,t.event.target_method," ",t.event.args,`
                        `)}}function H(r,l){if(r&1&&(e(0,`
                    `),i(1,"tr"),e(2,`
                      `),i(3,"th",5),e(4),n(),e(5,`
                      `),i(6,"td"),e(7),n(),e(8,`
                      `),i(9,"td"),e(10),n(),e(11,`
                      `),i(12,"td"),e(13,`
                        `),m(14,B,1,1),m(15,k,1,2),n(),e(16,`
                    `),n(),e(17,`
                  `)),r&2){let t=l.$implicit,o=l.$index,d=c(2);a(4),p(o+1),a(3),p(t.timestamp_iso),a(3),p(t.event.name),a(4),s(d.isScheduledEvent(t.event)?14:-1),a(),s(d.isScheduledEvent(t.event)?-1:15)}}function M(r,l){if(r&1&&(i(0,"div")(1,"p"),e(2),n(),i(3,"p"),e(4),n(),i(5,"c-row"),e(6,`
      `),i(7,"c-col",0),e(8,`
        `),i(9,"c-card",1),e(10,`
          `),i(11,"c-card-header"),e(12,`
          `),n(),e(13,`
          `),i(14,"c-card-body"),e(15,`
            `),i(16,"app-docs-example",2),e(17,`
              `),i(18,"table",3),e(19,`
                `),i(20,"thead"),e(21,`
                  `),i(22,"tr"),e(23,`
                    `),i(24,"th",4),e(25,"#"),n(),e(26,`
                    `),i(27,"th",4),e(28,"Time"),n(),e(29,`
                    `),i(30,"th",4),e(31,"Name"),n(),e(32,`
                    `),i(33,"th",4),e(34,"Action"),n(),e(35,`
                  `),n(),e(36,`
                `),n(),e(37,`
                `),i(38,"tbody"),e(39,`
                  `),_(40,H,18,5,null,null,E),n(),e(42,`
              `),n(),e(43,`
            `),n(),e(44,`
          `),n(),e(45,`
        `),n(),e(46,`
      `),n(),e(47,`
    `),n()()),r&2){let t=c();a(2),x("Size: ",t.schedulerData.event_meta.size),a(2),x("Tag: ",t.schedulerData.event_meta.tag),a(36),g(t.events)}}var W=(()=>{class r{constructor(t){this.schedulerService=t,this.events=[]}ngOnInit(){this.schedulerService.getSchedulerData().subscribe({next:t=>{this.schedulerData=t,this.events=t.events,console.log(t)},error:t=>console.error("Error fetching scheduler data",t)})}isScheduledEvent(t){return t.fichero!==void 0}static{this.\u0275fac=function(o){return new(o||r)(f($))}}static{this.\u0275cmp=C({type:r,selectors:[["scheduler-tables"]],decls:3,vars:1,consts:[["xs","12"],[1,"mb-4"],["href","components/table/scheduler"],["cTable",""],["scope","col"],["scope","row"]],template:function(o,d){o&1&&(i(0,"h1"),e(1,"Scheduler"),n(),m(2,M,48,2,"div")),o&2&&(a(2),s(d.schedulerData?2:-1))},dependencies:[F,j,T,y,w,U,R],encapsulation:2})}}return r})();export{W as SchedulerComponent};
