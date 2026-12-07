# Backend 

Plan: Implementing a Postgres Database utilizing Typescript and Prisma

Basic Flow:

A chapter lead logs in, submits an event and its items through the dashboard, the API checks it and saves it in Postgres, and the dashboard reads totals back out (people served, items given, events per chapter). Requests go from the dashboard through API Gateway to Lambda, which is the only part that talks to the database.

Decision: 12/2/2026
Utilizing Prisima v7 Design for DB + Lamdba
AWS Lambda + Prisma v7, confirmed by [Adil] via Jira. Express removed. 
Open questions: connection limits, VPC/NAT cost

v7 choosen due to more support + longer existance then the newer v8 version

Decision: 12/4/2026
Merged and cleaned branches from muneebs end. 