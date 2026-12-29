# AWS First Year Learning Game

A responsive, vanilla HTML/CSS/JavaScript quiz game for learning AWS fundamentals. The dark purple and neon theme is inspired by the AWS SBG NMIET Cloud Quest look.

## Stages

1. Infrastructure Setup — VPC and EC2
2. Storage and Databases — S3, EBS, and RDS
3. Identity and Security — IAM and least privilege
4. High Availability and Scaling — load balancing and Auto Scaling
5. Monitoring and Cost — CloudWatch, CloudTrail, and Budgets
6. Serverless and Messaging — Lambda, API Gateway, and SQS
7. Architecture and Deployment — CloudFormation, DNS, and resilience

Each stage has five questions: three single-choice, one multiple-select, and one true/false. A score of 60% passes. The quiz includes previous/next navigation, progress, results, retry, and best-score tracking in browser storage.

## Run locally

1. Open this repository folder in Visual Studio Code.
2. Open `index.html` with Live Server (or click **Go Live**).
3. Open the dashboard at `http://127.0.0.1:5501/` and choose a stage.

The included `.vscode/settings.json` configures Live Server to use port `5501`.

## Project structure

```text
index.html
style.css
script.js
quizzes/
  quiz-app.js
  quiz.css
  stage1.html ... stage7.html
```

No frontend framework or build step is required.
