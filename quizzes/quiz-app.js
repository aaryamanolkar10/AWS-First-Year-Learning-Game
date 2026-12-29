(function(){
const S=[
{title:"Infrastructure Setup",focus:"VPC + EC2",q:[
["SINGLE CHOICE","What is the primary purpose of an Amazon VPC?","Select one correct answer.",["Store application files","Create an isolated virtual network","Monitor application performance","Manage database backups"],[1]],
["SINGLE CHOICE","Which component connects a VPC to the internet?","Select one correct answer.",["Internet Gateway","Security Group","Route Table","Amazon S3"],[0]],
["SINGLE CHOICE","Which AWS service provides virtual servers?","Select one correct answer.",["Amazon S3","Amazon RDS","Amazon EC2","Amazon CloudWatch"],[2]],
["MULTIPLE SELECT","Which are commonly used VPC components?","Select all correct answers.",["Subnets","Route Tables","Internet Gateway","S3 Bucket"],[0,1,2],true],
["TRUE / FALSE","A Security Group controls inbound and outbound traffic for associated AWS resources.","Select True or False.",["True","False"],[0]]
]},
{title:"Storage & Databases",focus:"S3 + EBS + RDS",q:[
["SINGLE CHOICE","Which AWS service is designed for scalable object storage?","Select one correct answer.",["Amazon S3","Amazon EBS","Amazon EC2","AWS IAM"],[0]],
["SINGLE CHOICE","Which service provides managed relational databases?","Select one correct answer.",["Amazon RDS","Amazon SQS","Amazon CloudFront","AWS Lambda"],[0]],
["SINGLE CHOICE","What type of storage is Amazon EBS?","Select one correct answer.",["Block storage for EC2","Object storage for websites","A DNS service","A message queue"],[0]],
["MULTIPLE SELECT","Which are AWS storage or database services?","Select all correct answers.",["Amazon S3","Amazon EBS","Amazon RDS","Amazon Route 53"],[0,1,2],true],
["TRUE / FALSE","Objects are stored inside Amazon S3 buckets.","Select True or False.",["True","False"],[0]]
]},
{title:"Identity & Security",focus:"IAM + Access",q:[
["SINGLE CHOICE","What does AWS IAM help you manage?","Select one correct answer.",["Identities and permissions","Virtual machine disks","DNS records","Database backups"],[0]],
["SINGLE CHOICE","What does the principle of least privilege mean?","Select one correct answer.",["Grant only the permissions required","Give every user administrator access","Share one root account","Disable access logging"],[0]],
["SINGLE CHOICE","What is a common use for an IAM role?","Select one correct answer.",["Give an AWS service temporary permissions","Store objects","Create a subnet","Resolve DNS names"],[0]],
["MULTIPLE SELECT","Which practices improve account security?","Select all correct answers.",["Enable MFA","Use least-privilege policies","Use roles for workloads","Share root credentials"],[0,1,2],true],
["TRUE / FALSE","IAM policies define what actions an identity is allowed or denied.","Select True or False.",["True","False"],[0]]
]},
{title:"High Availability & Scaling",focus:"Load Balancing + Auto Scaling",q:[
["SINGLE CHOICE","What does an Elastic Load Balancer do?","Select one correct answer.",["Distributes incoming traffic across targets","Stores database backups","Creates IAM users","Compiles application code"],[0]],
["SINGLE CHOICE","What can an Auto Scaling group do?","Select one correct answer.",["Adjust instance capacity to meet demand","Register domain names","Encrypt S3 objects only","Create SQL queries"],[0]],
["SINGLE CHOICE","What is an Availability Zone?","Select one correct answer.",["An isolated location within an AWS Region","A billing account","A global object bucket","A type of IAM policy"],[0]],
["MULTIPLE SELECT","Which choices can improve application availability?","Select all correct answers.",["Deploy across multiple Availability Zones","Use health checks","Use a load balancer","Run every component on one instance"],[0,1,2],true],
["TRUE / FALSE","An Auto Scaling group can replace instances that become unhealthy.","Select True or False.",["True","False"],[0]]
]},
{title:"Monitoring & Cost",focus:"CloudWatch + CloudTrail + Budgets",q:[
["SINGLE CHOICE","Which service collects metrics and logs and can create alarms?","Select one correct answer.",["Amazon CloudWatch","Amazon Route 53","Amazon EBS","AWS IAM"],[0]],
["SINGLE CHOICE","Which service records AWS account API activity?","Select one correct answer.",["AWS CloudTrail","Amazon S3 Glacier","Amazon EC2","AWS WAF"],[0]],
["SINGLE CHOICE","Which service helps track spending against a threshold?","Select one correct answer.",["AWS Budgets","Amazon VPC","Amazon SQS","AWS Lambda"],[0]],
["MULTIPLE SELECT","Which are useful for operational visibility?","Select all correct answers.",["CloudWatch alarms","CloudTrail event history","AWS Budgets alerts","Disabling all logs"],[0,1,2],true],
["TRUE / FALSE","AWS Budgets can alert when actual or forecasted costs reach a configured threshold.","Select True or False.",["True","False"],[0]]
]},
{title:"Serverless & Messaging",focus:"Lambda + API Gateway + SQS",q:[
["SINGLE CHOICE","What is AWS Lambda primarily used for?","Select one correct answer.",["Run code in response to events without managing servers","Host a relational database","Create VPC subnets","Register domain names"],[0]],
["SINGLE CHOICE","What can Amazon API Gateway provide?","Select one correct answer.",["Managed API endpoints","Block storage volumes","An EC2 operating system","A private DNS resolver only"],[0]],
["SINGLE CHOICE","What is a common purpose of Amazon SQS?","Select one correct answer.",["Decouple application components with message queues","Store virtual machine images","Manage user passwords","Distribute static files globally"],[0]],
["MULTIPLE SELECT","Which services are often used in a serverless application?","Select all correct answers.",["AWS Lambda","Amazon API Gateway","Amazon SQS","Amazon EBS"],[0,1,2],true],
["TRUE / FALSE","AWS Lambda can run code when configured events occur.","Select True or False.",["True","False"],[0]]
]},
{title:"Architecture & Deployment",focus:"IaC + DNS + Resilience",q:[
["SINGLE CHOICE","What does AWS CloudFormation help you do?","Select one correct answer.",["Define and provision infrastructure from templates","Monitor keyboard input","Store relational table rows","Replace all IAM policies"],[0]],
["SINGLE CHOICE","Which AWS service provides DNS and domain routing?","Select one correct answer.",["Amazon Route 53","Amazon EBS","AWS KMS","Amazon SQS"],[0]],
["SINGLE CHOICE","Which is a sound design practice for a critical workload?","Select one correct answer.",["Plan for failure and test recovery","Use one server with no backups","Share administrator credentials","Avoid monitoring"],[0]],
["MULTIPLE SELECT","Which practices support reliable and secure architecture?","Select all correct answers.",["Use multiple Availability Zones where appropriate","Back up important data","Apply least privilege","Remove health checks"],[0,1,2],true],
["TRUE / FALSE","Infrastructure as code makes infrastructure changes repeatable and reviewable.","Select True or False.",["True","False"],[0]]
]}
];
const stage=Number(location.pathname.match(/stage([1-7])\.html/i)?.[1]||1),data=S[stage-1],questions=data.q;questions.forEach(q=>{const order=q[3].map((text,index)=>({text,index}));for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}const remap=new Map(order.map((item,index)=>[item.index,index]));q[3]=order.map(item=>item.text);q[4]=q[4].map(index=>remap.get(index))});let current=0,answers=questions.map(()=>[]);
const $=id=>document.getElementById(id);
$("stageTag").textContent="STAGE "+String(stage).padStart(2,"0")+" · CHALLENGE";
$("stageTitle").textContent=data.title;$("stageDescription").textContent="Focus: "+data.focus+". Answer five questions to complete this stage.";
document.title="Stage "+String(stage).padStart(2,"0")+" | "+data.title+" | AWS SBG NMIET";
function render(){const q=questions[current];$("questionNumber").textContent="QUESTION "+String(current+1).padStart(2,"0")+" / 05";$("questionType").textContent=q[0];$("questionText").textContent=q[1];$("instruction").textContent=q[2];$("progressBar").style.width=((current+1)/questions.length*100)+"%";$("progressBar").parentElement.setAttribute("aria-valuenow",String(current+1));$("optionsContainer").replaceChildren();q[3].forEach((label,i)=>{const b=document.createElement("button");b.type="button";b.className="option"+(answers[current].includes(i)?" selected":"");b.textContent=label;b.setAttribute("aria-pressed",String(answers[current].includes(i)));b.addEventListener("click",()=>{if(q[5])answers[current]=answers[current].includes(i)?answers[current].filter(x=>x!==i):answers[current].concat(i);else answers[current]=[i];render()});$("optionsContainer").appendChild(b)});$("prevBtn").disabled=current===0;$("nextBtn").textContent=current===4?"Submit Quiz":"Next Question →"}
function finish(){let score=0;questions.forEach((q,i)=>{const a=answers[i].slice().sort((x,y)=>x-y),c=q[4].slice().sort((x,y)=>x-y);if(a.length===c.length&&a.every((v,j)=>v===c[j]))score++});const pct=Math.round(score/5*100),pass=pct>=60;try{const r=JSON.parse(localStorage.getItem("awsQuizStageResults")||"{}"),old=r[stage];r[stage]={score:Math.max(score,old?.score||0),passed:pass||!!old?.passed};localStorage.setItem("awsQuizStageResults",JSON.stringify(r))}catch(e){}$("quizCard").classList.add("hidden");$("resultCard").classList.remove("hidden");$("resultIcon").textContent=pass?"✓":"↻";$("resultTitle").textContent=pass?"Stage Completed!":"Keep Practicing";$("resultMessage").textContent=pass?"You passed Stage "+stage+". Nice work.":"You need at least 60% to pass. Review and try again.";$("scoreValue").textContent=score+"/5";$("percentageValue").textContent=pct+"%";$("resultCard").focus()}
$("prevBtn").addEventListener("click",()=>{if(current>0){current--;render()}});$("nextBtn").addEventListener("click",()=>{if(!answers[current].length){alert("Please select an answer first.");return}if(current<4){current++;render()}else finish()});$("retryBtn").addEventListener("click",()=>{current=0;answers=questions.map(()=>[]);$("resultCard").classList.add("hidden");$("quizCard").classList.remove("hidden");render()});render()
})();

