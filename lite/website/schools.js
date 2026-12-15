const sources=["https://www.monash.edu/students/admin/assessments/results/wam","https://students.unimelb.edu.au/course-admin/wam","https://www.sydney.edu.au/students/results/weighted-average-mark/how-to-find-my-wam.html","https://www.unsw.edu.au/student/managing-your-studies/academic-life/grades-results-academic-standing/guide","https://www.anu.edu.au/students/program-administration/assessments-exams/grade-point-average-gpa","https://my.uq.edu.au/information-and-services/manage-my-program/exams-and-assessment/final-grades","https://adelaide.edu.au/students/manage-study/assessments-exams/grade-point-average-and-weighted-average-mark/","https://www.monash.edu/students/admin/assessments/results/gpa","https://www.uwa.edu.au/students/-/media/Project/UWA/UWA/Students/Docs/Graduation/australian_higher_education_graduation_statement-mastersred.pdf#page=3","https://students.unimelb.edu.au/course-admin/results/previous-grading-schemes","https://www.sydney.edu.au/students/results/guide-to-grades.html","https://www.anu.edu.au/students/program-administration/assessments-exams/grading-scale","https://policies.uq.edu.au/document/view-current.php?id=184&version=9","https://policies.anu.edu.au/ppl/pdfdownload/801#page=16","https://adelaide.edu.au/about/policies/assessment-policy/grading-procedure/","https://www.uwa.edu.au/students/your-studies/exams-assessments-and-results/results-and-progressions","https://policies.uq.edu.au/download.php?id=184&version=7#page=14"];
const schools={
mon:['Monash University','Monash','\u83ab\u7eb3\u4ec0\u5927\u5b66',6,'credit points','N P C D HD',[0,50,60,70,80],{HD:4,D:3,C:2,P:1,NP:0.7,N:0.3,NH:0.3,WN:0},[0,7],'https://handbook.monash.edu/','First-year undergraduate credits count half for WAM only. Include failed and repeated attempts. Exclude SFR, WI, PGO and deferred outcomes. Choose Australian GPA or Malaysian CGPA.','\u4ec5\u672c\u79d1\u4e00\u5e74\u7ea7\u8bfe\u7a0b\u5728 WAM \u4e2d\u51cf\u534a。\u8ba1\u5165\u4e0d\u53ca\u683c\u53ca\u91cd\u4fee\u8bb0\u5f55，\u6392\u9664 SFR、WI、PGO \u53ca\u5ef6\u671f\u6210\u7ee9。\u53ef\u9009\u62e9\u6fb3\u6d32 GPA \u6216\u9a6c\u6765\u897f\u4e9a CGPA。'],
mel:['The University of Melbourne','UniMelb','\u58a8\u5c14\u672c\u5927\u5b66',12.5,'points','N P H3 H2B H2A H1',[0,50,65,70,75,80],null,[1,9],'https://handbook.unimelb.edu.au/2026/subjects','Standard marked subjects including fails. Exclude non-numeric credit and pending results. Special 2020 and 2021 adjustments are outside this model.','\u8ba1\u5165\u6709\u5206\u6570\u7684\u79d1\u76ee\u53ca\u4e0d\u53ca\u683c\u6210\u7ee9。\u6392\u9664\u65e0\u5206\u6570\u62b5\u514d\u53ca\u5f85\u5b9a\u6210\u7ee9。\u4e0d\u9002\u7528\u4e8e 2020 \u53ca 2021 \u7279\u6b8a\u8c03\u6574。'],
syd:['The University of Sydney','USYD','\u6089\u5c3c\u5927\u5b66',6,'credit points','FA PS CR DI HD',[0,50,65,75,85],null,[2,10],'https://www.sydney.edu.au/units','General level weight 1 only. Use attempted credits with eligible marks. Exclude WD and unmarked results. Faculty weighting and CWAM excluded. No university GPA.','\u4ec5\u9002\u7528\u4e8e\u7ea7\u522b\u6743\u91cd\u4e3a 1 \u7684\u4e00\u822c\u60c5\u51b5。\u6309\u6709\u6548\u5206\u6570\u5bf9\u5e94\u7684\u5c1d\u8bd5\u5b66\u5206\u8ba1\u7b97，\u6392\u9664 WD \u53ca\u65e0\u5206\u6570\u7ed3\u679c。\u4e0d\u9002\u7528\u4e8e\u7279\u6b8a\u5b66\u9662\u6216 CWAM。\u65e0\u6821\u7ea7 GPA。'],
nsw:['UNSW Sydney','UNSW','\u65b0\u5357\u5a01\u5c14\u58eb\u5927\u5b66',6,'UOC','FL PS CR DN HD',[0,50,65,75,85],null,[3],'https://www.handbook.unsw.edu.au/','General numerical results including fails. AF counts as zero since 2003. Exclude external transfer, SY and unmarked results. Check internal transfers and faculty WAM separately.','\u4e00\u822c\u6570\u503c\u6210\u7ee9\u542b\u4e0d\u53ca\u683c。2003 \u5e74\u8d77 AF \u8ba1\u96f6。\u6392\u9664\u5916\u6821\u62b5\u514d、SY \u53ca\u65e0\u5206\u6570\u6210\u7ee9。\u6821\u5185\u8f6c\u5b66\u53ca\u5b66\u9662 WAM \u53e6\u6838。'],
anu:['Australian National University','ANU','\u6fb3\u5927\u5229\u4e9a\u56fd\u7acb\u5927\u5b66',6,'units','N P CR D HD',[0,50,60,70,80],{HD:7,D:6,CR:5,P:4,PS:4,N:0,NCN:0,WN:0},[4,11,13],'https://programsandcourses.anu.edu.au/','Post-1993 standard coursework. Exclude WD, WL, pending, STI and STE. For WAM where required, NCN and WN count as zero. Check honours separately.','\u9002\u7528 1994 \u5e74\u8d77\u666e\u901a\u6388\u8bfe\u8bfe\u7a0b。\u6392\u9664 WD、WL、\u5f85\u5b9a、STI \u548c STE。\u9700\u8981 WAM \u65f6 NCN \u548c WN \u8ba1\u96f6。\u8363\u8a89\u8bfe\u7a0b\u53e6\u6838。'],
uq:['The University of Queensland','UQ','\u6606\u58eb\u5170\u5927\u5b66',2,'units','',[],{'7':7,'6':6,'5':5,'4':4,'3':3,'2':2,'1':1,N:2},[5,12,16],'https://programs-courses.uq.edu.au/','Use published grades 1 to 7. Exclude ungraded P. N counts as 2. No universal percentage cutoffs assumed. Use the course profile for exam targets.','\u4f7f\u7528\u6b63\u5f0f\u7684 1 \u81f3 7 \u7b49\u7ea7。\u65e0\u7b49\u7ea7 P \u6392\u9664，N \u8ba1 2。\u767e\u5206\u5236\u5206\u754c\u6309\u5177\u4f53\u8bfe\u7a0b\u8981\u6c42\u8f93\u5165。'],
uwa:['The University of Western Australia','UWA','\u897f\u6fb3\u5927\u5b66',6,'credit points','N P CR D HD',[0,50,60,70,80],{HD:7,D:6,CR:5,P:4,PS:4,N:0,'N+':0,FC:0,FN:0,FS:0,UF:0,WE:0},[8,15],'https://handbooks.uwa.edu.au/','Estimate using the published historical key. Current cohort applicability unverified. Exclude UP, WD and pending results. Use numerical marks for estimated WAM.','\u6309\u5386\u53f2\u6210\u7ee9\u8bf4\u660e\u4f30\u7b97，\u5c1a\u672a\u786e\u8ba4\u5f53\u524d\u5165\u5b66\u5e74\u4efd\u9002\u7528\u6027。\u6392\u9664 UP、WD \u548c\u5f85\u5b9a\u6210\u7ee9。\u6709\u5206\u6570\u8bfe\u7a0b\u53ef\u4f30\u7b97 WAM。'],
ade:['Adelaide University','AU','\u963f\u5fb7\u83b1\u5fb7\u5927\u5b66',6,'units','F P C D HD',[0,50,65,75,85],{HD:7,D:6,C:5,P:4,F:1.5,FH:1.5,WF:1.5},[6,14],'https://adelaide.edu.au/study/courses/2026/','2026 program rules. Exclude non-graded results and W. Exclude all withdrawals for WAM. Transition GPA only: choose the original institution per row. UniSA NGP counts as 4 only if it improves cumulative GPA. Old passes count 4.5 and old WF is excluded. Use converted credits for WAM. Official results truncate to two decimals.','2026 \u65b0\u6821\u89c4\u5219。\u6392\u9664\u65e0\u7b49\u7ea7\u53ca W，WAM \u6392\u9664\u6240\u6709\u9000\u8bfe。\u8fc7\u6e21 GPA \u9010\u884c\u9009\u62e9\u539f\u6821，UniSA \u7684 NGP \u4ec5\u5728\u80fd\u63d0\u5347\u7d2f\u8ba1\u7ee9\u70b9\u65f6\u6309 4 \u8ba1\u5165。\u65e7\u6821 P \u8ba1 4.5，\u65e7 WF \u6392\u9664。WAM \u8bf7\u7528\u5df2\u6362\u7b97\u5b66\u5206。\u5b98\u65b9\u622a\u65ad\u81f3\u4e24\u4f4d\u5c0f\u6570。']
};
function band(s,n){return s[6].length?s[5].split(' ')[s[6].findLastIndex(x=>n>=x)]:'—'}
const malaysia={HD:4,D:3.67,C:2.85,P:2.15,NP:1.7,N:1.15,NH:1.15,WN:0};
function gpaCalc(id,rows,my=false){
 const scale=id==='mon'&&my?malaysia:schools[id][7];
 let sum=0,weight=0,sem=0,load=0,ngp=0;
 for(const [g,c,period,origin] of rows){
  if(!g&&!c)continue;
  if(g==='skip')continue;
  const old=id==='ade'&&['uoa','unisa'].includes(origin);
  if(old&&g==='WF')continue;
  const conditional=old&&origin==='unisa'&&g==='NGP';
  if((!conditional&&!Object.hasOwn(scale,g))||!creditOK(id,c,'row',origin))return null;
  const w=+c*(old?(origin==='uoa'?2:4/3):1),v=w*(old&&g==='P'?4.5:scale[g]);
  if(conditional){ngp+=w;continue}
  sum+=v;weight+=w;if(period==='term'){sem+=v;load+=w}
 }
 return {sum,weight,ngp,current:weight?Math.max(sum/weight,(sum+4*ngp)/(weight+ngp)):null,term:load?sem/load:null};
}
function plan(sum,weight,future,score,reverse){
 return reverse?Math.ceil(((score*(weight+future)-sum)/future)*1000-1e-8)/1000:(sum+future*score)/(weight+future)
}

function forecast(state,future,score,reverse){
 const plain=plan(state.sum,state.weight,future,score,reverse);
 if(!state.ngp)return plain;
 const adjusted=plan(state.sum+4*state.ngp,state.weight+state.ngp,future,score,reverse);
 return reverse?Math.min(plain,adjusted):Math.max(plain,adjusted);
}

// Input grids for supported study loads. These are not enrolment limits.
function creditStep(id,kind,origin){
 if(id==='ade'&&kind==='row'&&origin==='unisa')return 0.25;
 if(id==='ade'&&kind==='row'&&origin==='uoa')return 0.5;
 if(id==='mon')return kind==='wam'?1:6;
 return {mel:6.25,uwa:6,uq:0.2,nsw:1,syd:1,anu:1,ade:1}[id];
}
function creditOK(id,raw,kind,origin){
 const str=String(raw).trim();
 if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(str)||/\.\d{2}.*[1-9]/.test(str))return false;
 const n=Number(str);
 if(n>10000||n<0||(!n&&kind!=='wam'&&kind!=='unit'))return false;
 if(id==='uq'){
  if(Number.isInteger(n))return true;
  if(kind!=='future')return n===3.2;
  // A total can contain whole units and several 3.2-unit courses.
  const tenths=Math.round(n*10);
  return tenths/10===n && tenths%2===0 && tenths>=32*((tenths%10)/2);
 }
 return Number.isInteger(n/creditStep(id,kind,origin));
}
