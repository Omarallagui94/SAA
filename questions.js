const quizData = [
  {
    "question": "Which set of Amazon S3 features helps to prevent and recover from accidental data loss?",
    "options": [
      {
        "text": "Object lifecycle and service access logging.",
        "correct": false
      },
      {
        "text": "Object versioning and Multi-factor authentication.",
        "correct": true
      },
      {
        "text": "Access controls and server-side encryption.",
        "correct": false
      },
      {
        "text": "Website hosting and Amazon S3 policies.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "What is the minimum time interval for the data that Amazon CloudWatch receives and aggregates?",
    "options": [
      {
        "text": "One second.",
        "correct": false
      },
      {
        "text": "Five seconds.",
        "correct": false
      },
      {
        "text": "One minute.",
        "correct": true
      },
      {
        "text": "Three minutes.",
        "correct": false
      },
      {
        "text": "Five minutes.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user has launched an EC2 instance. The instance got terminated as soon as it was launched. Which of the below mentioned options is not a possible reason for this?",
    "options": [
      {
        "text": "The user account has reached the maximum volume limit.",
        "correct": false
      },
      {
        "text": "The AMI is missing. It is the required part.",
        "correct": false
      },
      {
        "text": "The snapshot is corrupt.",
        "correct": false
      },
      {
        "text": "The user account has reached the maximum EC2 instance limit.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Your website is serving on-demand training videos to your workforce. Videos are uploaded monthly in high resolution MP4 format. Your workforce is distributed globally often on the move and using company-provided tablets that require the HTTP Live Streaming (HLS) protocol to watch a video. Your company has no video transcoding expertise and it required you may need to pay for a consultant. How do you implement the most cost-efficient architecture without compromising high availability and quality of video delivery?",
    "options": [
      {
        "text": "A video transcoding pipeline running on EC2 using SQS to distribute tasks and Auto Scaling to adjust the number of nodes depending on the length of the queue. EBS volumes to host videos and EBS snapshots to incrementally backup original files after a few days. CloudFront to serve HLS transcoded videos from EC2.",
        "correct": false
      },
      {
        "text": "Elastic Transcoder to transcode original high-resolution MP4 videos to HLS. EBS volumes to host videos and EBS snapshots to incrementally backup original files after a few days. CloudFront to serve HLS transcoded videos from EC2.",
        "correct": false
      },
      {
        "text": "Elastic Transcoder to transcode original high-resolution MP4 videos to HLS. S3 to host videos with Lifecycle Management to archive original files to Glacier after a few days. CloudFront to serve HLS transcoded videos from S3.",
        "correct": true
      },
      {
        "text": "A video transcoding pipeline running on EC2 using SQS to distribute tasks and Auto Scaling to adjust the number of nodes depending on the length of the queue. S3 to host videos with Lifecycle Management to archive all files to Glacier after a few days. CloudFront to serve HLS transcoded videos from Glacier.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You are designing an intrusion detection prevention (IDS/IPS) solution for a customer web application in a single VPC. You are considering the options for implementing IOS IPS protection for traffic coming from the Internet. Which of the following options would you consider? (Choose 2 answers)",
    "options": [
      {
        "text": "Implement IDS/IPS agents on each Instance running in VPC.",
        "correct": true
      },
      {
        "text": "Configure an instance in each subnet to switch its network interface card to promiscuous mode and analyze network traffic.",
        "correct": false
      },
      {
        "text": "Implement Elastic Load Balancing with SSL listeners in front of the web applications.",
        "correct": false
      },
      {
        "text": "Implement a reverse proxy layer in front of web servers and configure IDS/ IPS agents on each reverse proxy server.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which of the following are valid statements about Amazon S3? (Choose 2 answers)",
    "options": [
      {
        "text": "Amazon S3 provides read-after-write consistency for any type of PUT or DELETE.",
        "correct": false
      },
      {
        "text": "Consistency is not guaranteed for any type of PUT or DELETE.",
        "correct": false
      },
      {
        "text": "A successful response to a PUT request only occurs when a complete object is saved.",
        "correct": true
      },
      {
        "text": "Partially saved objects are immediately readable with a GET after an overwrite PU.",
        "correct": false
      },
      {
        "text": "S3 provides eventual consistency for overwrite PUTS and DELETE.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "How can the domain's zone apex, for example, 'myzoneapexdomain.com', be pointed towards an Elastic Load Balancer?",
    "options": [
      {
        "text": "By using an Amazon Route 53 Alias record.",
        "correct": true
      },
      {
        "text": "By using an AAAA record.",
        "correct": false
      },
      {
        "text": "By using an Amazon Route 53 CNAME record.",
        "correct": false
      },
      {
        "text": "By using an A record.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "When should I choose Provisioned IOPS over Standard RDS storage?",
    "options": [
      {
        "text": "If you have batch-oriented workloads.",
        "correct": false
      },
      {
        "text": "If you use production online transaction processing (OLTP) workloads.",
        "correct": true
      },
      {
        "text": "If you have workloads that are not sensitive to consistent performance.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Your department creates regular analytics reports from your company's log files All log data is collected in Amazon S3 and processed by daily Amazon Elastic MapReduce (EMR) jobs that generate daily PDF reports and aggregated tables in CSV format for an Amazon Redshift data warehouse. Which of the following alternatives will lower costs without compromising average performance of the system or data integrity for the raw data?",
    "options": [
      {
        "text": "Use reduced redundancy storage (RRS) for all data in S3. Use a combination of Spot Instances and Reserved Instances for Amazon EMR jobs. Use Reserved Instances for Amazon Redshift.",
        "correct": false
      },
      {
        "text": "Use reduced redundancy storage (RRS) for PDF and .csv data in S3. Add Spot Instances to EMR jobs. Use Spot Instances for Amazon Redshift.",
        "correct": false
      },
      {
        "text": "Use reduced redundancy storage (RRS) for PDF and .csv data in Amazon S3. Add Spot Instances to Amazon EMR jobs. Use Reserved Instances for Amazon Redshift.",
        "correct": true
      },
      {
        "text": "Use reduced redundancy storage (RRS) for all data in Amazon S3. Add Spot Instances to Amazon EMR jobs. Use Reserved Instances for Amazon Redshift.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Because of the extensibility limitations of striped storage attached to Windows Server, Amazon RDS does not currently support increasing storage on a [...] DB Instance.",
    "options": [
      {
        "text": "SQL Server.",
        "correct": true
      },
      {
        "text": "MySQL.",
        "correct": false
      },
      {
        "text": "Oracle.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "In regards to IAM you can edit user properties later, but you cannot use the console to change the [...].",
    "options": [
      {
        "text": "user name.",
        "correct": true
      },
      {
        "text": "password.",
        "correct": false
      },
      {
        "text": "default group.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "In Amazon EC2 Container Service, are other container types supported?",
    "options": [
      {
        "text": "Yes, EC2 Container Service supports any container service you need.",
        "correct": false
      },
      {
        "text": "Yes, EC2 Container Service also supports Microsoft container service.",
        "correct": false
      },
      {
        "text": "No, Docker is the only container platform supported by EC2 Container Service presently.",
        "correct": true
      },
      {
        "text": "Yes, EC2 Container Service supports Microsoft container service and Openstack.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Content and Media Server is the latest requirement that you need to meet for a client. The client has been very specific about his requirements such as low latency, high availability, durability, and access control. Potentially there will be millions of views on this server and because of 'spiky' usage patterns, operations teams will need to provision static hardware, network, and management resources to support the maximum expected need. The Customer base will be initially low but is expected to grow and become more geographically distributed. Which of the following would be a good solution for content distribution?",
    "options": [
      {
        "text": "Amazon S3 as both the origin server and for caching.",
        "correct": false
      },
      {
        "text": "AWS Storage Gateway as the origin server and Amazon EC2 for caching.",
        "correct": false
      },
      {
        "text": "AWS CloudFront as both the origin server and for caching.",
        "correct": false
      },
      {
        "text": "Amazon S3 as the origin server and Amazon CloudFront for caching.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Name the disk storage supported by Amazon Elastic Compute Cloud (EC2)",
    "options": [
      {
        "text": "None of these.",
        "correct": false
      },
      {
        "text": "Amazon AppStream store.",
        "correct": false
      },
      {
        "text": "Amazon SNS store.",
        "correct": false
      },
      {
        "text": "Amazon Instance Store.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "After an Amazon VPC instance is launched, can I change the VPC security groups it belongs to?",
    "options": [
      {
        "text": "Only if the tag 'VPC_Change_Group' is true.",
        "correct": false
      },
      {
        "text": "Yes. You can.",
        "correct": true
      },
      {
        "text": "No. You cannot.",
        "correct": false
      },
      {
        "text": "Only if the tag 'VPC Change Group' is true.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "If I want an instance to have a public IP address, which IP address should I use?",
    "options": [
      {
        "text": "Elastic IP Address.",
        "correct": true
      },
      {
        "text": "Class B IP Address.",
        "correct": false
      },
      {
        "text": "Class A IP Address.",
        "correct": false
      },
      {
        "text": "Dynamic IP Address.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Amazon RDS supports SOAP only through [...].",
    "options": [
      {
        "text": "HTTP or HTTPS.",
        "correct": false
      },
      {
        "text": "TCP/IP.",
        "correct": false
      },
      {
        "text": "HTTP.",
        "correct": false
      },
      {
        "text": "HTTPS.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following services natively encrypts data at rest within an AWS region? (Choose 2 answers)",
    "options": [
      {
        "text": "AWS Storage Gateway.",
        "correct": true
      },
      {
        "text": "Amazon DynamoDB.",
        "correct": false
      },
      {
        "text": "Amazon CloudFront.",
        "correct": false
      },
      {
        "text": "Amazon Glacier.",
        "correct": true
      },
      {
        "text": "Amazon Simple Queue Service.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which one of the following can't be used as an origin server with Amazon CloudFront?",
    "options": [
      {
        "text": "A web server running in your infrastructure.",
        "correct": false
      },
      {
        "text": "Amazon S3.",
        "correct": false
      },
      {
        "text": "Amazon Glacier.",
        "correct": true
      },
      {
        "text": "A web server running on Amazon EC2 instances.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Select the most correct The device name /dev/sdal (within Amazon EC2) is [...].",
    "options": [
      {
        "text": "possible for EBS volumes.",
        "correct": false
      },
      {
        "text": "reserved for the root device.",
        "correct": true
      },
      {
        "text": "recommended for EBS volumes.",
        "correct": false
      },
      {
        "text": "recommended for instance store volumes.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "How can I change the security group membership for interfaces owned by other AWS, such as Elastic Load Balancing?",
    "options": [
      {
        "text": "By using the service specific console or APICLI commands.",
        "correct": true
      },
      {
        "text": "None of these.",
        "correct": false
      },
      {
        "text": "Using Amazon EC2 API/CLI.",
        "correct": false
      },
      {
        "text": "Using all these methods.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have created a Route 53 latency record set from your domain to a machine in Northern Virginia and a similar record to a machine in Sydney. When a user located in US visits your domain he will be routed to",
    "options": [
      {
        "text": "Northern Virginia.",
        "correct": true
      },
      {
        "text": "Sydney.",
        "correct": false
      },
      {
        "text": "Both, Northern Virginia and Sydney.",
        "correct": false
      },
      {
        "text": "Depends on the Weighted Resource Record Sets.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "In the context of MySQL, version numbers are organized as MySQL version = X.Y.Z. What does X denote here?",
    "options": [
      {
        "text": "Release level.",
        "correct": false
      },
      {
        "text": "Minor version.",
        "correct": false
      },
      {
        "text": "Version number.",
        "correct": false
      },
      {
        "text": "Major version.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which one of the below doesn't affect Amazon CloudFront billing?",
    "options": [
      {
        "text": "Distribution Type.",
        "correct": true
      },
      {
        "text": "Data Transfer Out.",
        "correct": false
      },
      {
        "text": "Dedicated IP SSL Certificates.",
        "correct": false
      },
      {
        "text": "Requests.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Just when you thought you knew every possible storage option on AWS you hear someone mention Reduced Redundancy Storage (RRS) within Amazon S3. What is the ideal scenario to use Reduced Redundancy Storage (RRS)?",
    "options": [
      {
        "text": "Huge volumes of data.",
        "correct": false
      },
      {
        "text": "Sensitive data.",
        "correct": false
      },
      {
        "text": "Non-critical or reproducible data.",
        "correct": true
      },
      {
        "text": "Critical data.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Which of the following AWS CLI commands is syntactically incorrect?",
    "options": [
      {
        "text": "`$ aws ec2 describe-instances`.",
        "correct": false
      },
      {
        "text": "`$ aws ec2 start-instances --instance-ids i-1348636c`.",
        "correct": false
      },
      {
        "text": "`$ aws sns publish --topic-arn arn:aws:sns:us-east-1:546419318123:OperationsError -message \"Script Failure\"`.",
        "correct": true
      },
      {
        "text": "`$ aws sqs receive-message --queue-url https://queue.amazonaws.com/546419318123/Test`.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "When running my DB Instance as a Multi-AZ deployment, can I use the standby for read or write operations?",
    "options": [
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "Only with MSSQL based RDS.",
        "correct": false
      },
      {
        "text": "Only for Oracle RDS instances.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "In the Launch Db Instance Wizard, where can I select the backup and maintenance options?",
    "options": [
      {
        "text": "Under DB INSTANCE DETAILS.",
        "correct": false
      },
      {
        "text": "Under REVI EW.",
        "correct": false
      },
      {
        "text": "Under MANAGEMENT OPTIONS.",
        "correct": true
      },
      {
        "text": "Under ENGINE SELECTION.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What is the network performance offered by the c4.8xlarge instance in Amazon EC2?",
    "options": [
      {
        "text": "20 Gigabit.",
        "correct": false
      },
      {
        "text": "10 Gigabit.",
        "correct": true
      },
      {
        "text": "Very High but variable.",
        "correct": false
      },
      {
        "text": "5 Gigabit.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "In Amazon EC2, if your EBS volume stays in the detaching state, you can force the detachment by clicking [...].",
    "options": [
      {
        "text": "Force Detach.",
        "correct": true
      },
      {
        "text": "Detach Instance.",
        "correct": false
      },
      {
        "text": "AttachVolume.",
        "correct": false
      },
      {
        "text": "AttachInstance.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What does Amazon DynamoDB provide?",
    "options": [
      {
        "text": "A predictable and scalable MySQL database.",
        "correct": false
      },
      {
        "text": "A fast and reliable PL/SQL database cluster.",
        "correct": false
      },
      {
        "text": "A standalone Cassandra database, managed by Amazon Web Services.",
        "correct": false
      },
      {
        "text": "A fast, highly scalable managed NoSQL database service.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Security groups act like a firewall at the instance level, whereas [...] are an additional layer of security that act at the subnet level.",
    "options": [
      {
        "text": "DB Security Groups.",
        "correct": false
      },
      {
        "text": "VPC Security Groups.",
        "correct": false
      },
      {
        "text": "network ACLs.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have been asked to tighten up the password policies in your organization after a serious security breach, so you need to consider every possible security measure. Which of the following is not an account password policy for IAM Users that can be set?",
    "options": [
      {
        "text": "Force IAM users to contact an account administrator when the user has allowed his or her password to expire.",
        "correct": false
      },
      {
        "text": "A minimum password length.",
        "correct": false
      },
      {
        "text": "Force IAM users to contact an account administrator when the user has entered his password incorrectly.",
        "correct": true
      },
      {
        "text": "Prevent IAM users from reusing previous passwords.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Multi-AZ deployment [...] supported for Microsoft SQL Server DB Instances.",
    "options": [
      {
        "text": "is not currently.",
        "correct": true
      },
      {
        "text": "is as of 2013.",
        "correct": false
      },
      {
        "text": "is planned to be in 2014.",
        "correct": false
      },
      {
        "text": "will never be.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What does Amazon Elastic Beanstalk provide?",
    "options": [
      {
        "text": "A scalable storage appliance on top of Amazon Web Services.",
        "correct": false
      },
      {
        "text": "An application container on top of Amazon Web Services.",
        "correct": true
      },
      {
        "text": "A service by this name doesn't exist.",
        "correct": false
      },
      {
        "text": "A scalable cluster of EC2 instances.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You need to quickly set up an email-sending service because a client needs to start using it in the next hour. Amazon Simple Email Service (Amazon SES) seems to be the logical choice but there are several options available to set it up. Which of the following options to set up SES would best meet the needs of the client?",
    "options": [
      {
        "text": "Amazon SES console.",
        "correct": true
      },
      {
        "text": "AWS CloudFormation.",
        "correct": false
      },
      {
        "text": "SMTP Interface.",
        "correct": false
      },
      {
        "text": "AWS Elastic Beanstalk.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user is observing the EC2 CPU utilization metric on CloudWatch. The user has observed some interesting patterns while filtering over the 1 week period for a particular hour. The user wants to zoom that data point to a more granular period. How can the user do that easily with CloudWatch?",
    "options": [
      {
        "text": "The user can zoom a particular period by selecting that period with the mouse and then releasing the mouse.",
        "correct": true
      },
      {
        "text": "The user can zoom a particular period by specifying the aggregation data for that period.",
        "correct": false
      },
      {
        "text": "The user can zoom a particular period by double clicking on that period with the mouse.",
        "correct": false
      },
      {
        "text": "The user can zoom a particular period by specifying the period in the Time Range.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A company is running a batch analysis every hour on their main transactional DB, running on an RDS MySQL instance to populate their central Data Warehouse running on Redshift. During the execution of the batch their transactional applications are very slow. When the batch completes they need to update the top management dashboard with the new data. The dashboard is produced by another system running on-premises that is currently started when a manually-sent email notifies that an update is required. The on-premises system cannot be modified because it is managed by another team. How would you optimize this scenario to solve performance issues and automate the process as much as possible?",
    "options": [
      {
        "text": "Replace RDS with Redshift for the batch analysis and SNS to notify the on-premises system to update the dashboard.",
        "correct": true
      },
      {
        "text": "Replace RDS with Redshift for the batch analysis and SQS to send a message to the on-premises system to update the dashboard.",
        "correct": false
      },
      {
        "text": "Create an RDS Read Replica for the batch analysis and SNS to notify the on-premises system to update the dashboard.",
        "correct": false
      },
      {
        "text": "Create an RDS Read Replica for the batch analysis and SQS to send a message to the on-premises system to update the dashboard.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "You are configuring a new VPC for one of your clients for a cloud migration project, and only a public VPN will be in place. After you created your VPC, you created a new subnet, a new internet gateway, and attached your internet gateway to your VPC. When you launched your first instance into your VPC, you realized that you aren't able to connect to the instance, even if it is configured with an elastic IP. What should be done to access the instance?",
    "options": [
      {
        "text": "A route should be created as 0.0.0.0/0 and your internet gateway as target.",
        "correct": true
      },
      {
        "text": "Attach another ENI to the instance and connect via new ENI.",
        "correct": false
      },
      {
        "text": "A NAT instance should be created and all traffic should be forwarded to NAT instance.",
        "correct": false
      },
      {
        "text": "A NACL should be created that allows all outbound traffic.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have been asked to build a database warehouse using Amazon Redshift. You know a little about it, including that it is a SQL data warehouse solution, and uses industry standard ODBC and JDBC connections and PostgreSQL drivers. However, you are not sure about what sort of storage it uses for database tables. What sort of storage does Amazon Redshift use for database tables?",
    "options": [
      {
        "text": "InnoDB Tables.",
        "correct": false
      },
      {
        "text": "NDB data storage.",
        "correct": false
      },
      {
        "text": "Columnar data storage.",
        "correct": true
      },
      {
        "text": "NDB CLUSTER Storage.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user has attached 1 EBS volume to a VPC instance. The user wants to achieve the best fault tolerance of data possible. Which of the below mentioned options can help achieve fault tolerance?",
    "options": [
      {
        "text": "Attach one more volume with RAID 1 configuration.",
        "correct": true
      },
      {
        "text": "Attach one more volume with RAID 0 configuration.",
        "correct": false
      },
      {
        "text": "Connect multiple volumes and stripe them with RAID.",
        "correct": false
      },
      {
        "text": "Use the EBS volume as a root device.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which features can be used to restrict access to data in S3? (Choose 2 answers)",
    "options": [
      {
        "text": "Set an S3 ACL on the bucket or the object.",
        "correct": true
      },
      {
        "text": "Create a CloudFront distribution for the bucket.",
        "correct": false
      },
      {
        "text": "Set an S3 bucket policy.",
        "correct": true
      },
      {
        "text": "Enable IAM Identity Federation.",
        "correct": false
      },
      {
        "text": "Use S3 Virtual Hosting.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are in the process of creating a Route 53 DNS failover to direct traffic to two EC2 zones. Obviously, if one fails, you would like Route 53 to direct traffic to the other region. Each region has an ELB with some instances being distributed. What is the best way for you to configure the Route 53 health check?",
    "options": [
      {
        "text": "Route 53 doesn't support ELB with an internal health check. You need to create your own Route 53 health check of the ELB.",
        "correct": false
      },
      {
        "text": "Route 53 natively supports ELB with an internal health check. Turn 'Evaluate target health' off and 'Associate with Health Check' on and R53 will use the ELB's internal health check.",
        "correct": false
      },
      {
        "text": "Route 53 doesn't support ELB with an internal health check. You need to associate your resource record set for the ELB with your own health check.",
        "correct": false
      },
      {
        "text": "Route 53 natively supports ELB with an internal health check. Turn 'Evaluate target health' on and 'Associate with Health Check' off and R53 will use the ELB's internal health check.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "For each DB Instance class, what is the maximum size of associated storage capacity?",
    "options": [
      {
        "text": "5GB.",
        "correct": false
      },
      {
        "text": "1TB.",
        "correct": true
      },
      {
        "text": "2TB.",
        "correct": false
      },
      {
        "text": "500GB.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user is planning a highly available application deployment with EC2. Which of the below mentioned options will not help to achieve HA?",
    "options": [
      {
        "text": "Elastic IP address.",
        "correct": false
      },
      {
        "text": "PIOPS.",
        "correct": true
      },
      {
        "text": "AMI.",
        "correct": false
      },
      {
        "text": "Availability Zones.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What does specifying the mapping /dev/sdc=none when launching an instance do?",
    "options": [
      {
        "text": "Prevents /dev/sdc from creating the instance.",
        "correct": false
      },
      {
        "text": "Prevents /dev/sdc from deleting the instance.",
        "correct": false
      },
      {
        "text": "Set the value of /dev/sdc to 'zero'.",
        "correct": false
      },
      {
        "text": "Prevents /dev/sdc from attaching to the instance.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following statements is true of tagging an Amazon EC2 resource?",
    "options": [
      {
        "text": "You don't need to specify the resource identifier while terminating a resource.",
        "correct": false
      },
      {
        "text": "You can terminate, stop, or delete a resource based solely on its tags.",
        "correct": false
      },
      {
        "text": "You can't terminate, stop, or delete a resource based solely on its tags.",
        "correct": true
      },
      {
        "text": "You don't need to specify the resource identifier while stopping a resource.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are deploying an application to collect votes for a very popular television show. Millions of users will submit votes using mobile devices. The votes must be collected into a durable, scalable, and highly available data store for real-time public tabulation. Which service should you use?",
    "options": [
      {
        "text": "Amazon DynamoDB.",
        "correct": true
      },
      {
        "text": "Amazon Redshift.",
        "correct": false
      },
      {
        "text": "Amazon Kinesis.",
        "correct": false
      },
      {
        "text": "Amazon Simple Queue Service.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Are Reserved Instances available for Multi-AZ Deployments?",
    "options": [
      {
        "text": "Only for Cluster Compute instances.",
        "correct": false
      },
      {
        "text": "Yes for all instance types.",
        "correct": true
      },
      {
        "text": "Only for M3 instance types.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A [...] for a VPC is a collection of subnets (typically private) that you may want to designate for your backend RDS DB Instances.",
    "options": [
      {
        "text": "DB Subnet Set.",
        "correct": false
      },
      {
        "text": "RDS Subnet Group.",
        "correct": false
      },
      {
        "text": "DB Subnet Group.",
        "correct": true
      },
      {
        "text": "DB Subnet Collection.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "An instance is launched into a VPC subnet with the network ACL configured to allow all inbound traffic and deny all outbound traffic. The instance's security group is configured to allow SSH from any IP address and deny all outbound traffic. What changes need to be made to allow SSH access to the instance?",
    "options": [
      {
        "text": "The outbound security group needs to be modified to allow outbound traffic.",
        "correct": false
      },
      {
        "text": "The outbound network ACL needs to be modified to allow outbound traffic.",
        "correct": true
      },
      {
        "text": "Nothing, it can be accessed from any IP address using S3.",
        "correct": false
      },
      {
        "text": "Both the outbound security group and outbound network ACL need to be modified to allow outbound traffic.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You can modify the backup retention period; valid values are 0 (for no backup retention) to a maximum of [...] days.",
    "options": [
      {
        "text": "45.",
        "correct": false
      },
      {
        "text": "35.",
        "correct": true
      },
      {
        "text": "15.",
        "correct": false
      },
      {
        "text": "5.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "To serve Web traffic for a popular product your chief financial officer and IT director have purchased 10 ml large heavy utilization Reserved Instances (RIs) evenly spread across two Availability Zones. Route 53 is used to deliver the traffic to an Elastic Load Balancer (ELB). After several months, the product grows even more popular and you need additional capacity. As a result, your company purchases two C3.2xlarge medium utilization RIs. You register the two c3 2xlarge instances with your ELB and quickly find that the ml large instances are at 100% of capacity and the c3 2xlarge instances have significant capacity that's unused. Which option is the most cost effective and uses EC2 capacity most effectively?",
    "options": [
      {
        "text": "Use a separate ELB for each instance type and distribute load to ELBs with Route 53 weighted round robin.",
        "correct": true
      },
      {
        "text": "Configure Autoscaling group and Launch Configuration with ELB to add up to 10 more on-demand ml large instances when triggered by Cloudwatch. Shut off c3 2xlarge instances.",
        "correct": false
      },
      {
        "text": "Route traffic to EC2 ml large and c3 2xlarge instances directly using Route 53 latency based routing and health checks. Shut off ELB.",
        "correct": false
      },
      {
        "text": "Configure ELB with two c3 2xlarge Instances and use on-demand Autoscaling group for up to two additional c3.2xlarge instances. Shut off m1.large instances.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "An existing application stores sensitive information on a non-boot Amazon EBS data volume attached to an Amazon Elastic Compute Cloud instance. Which of the following approaches would protect the sensitive data on an Amazon EBS volume?",
    "options": [
      {
        "text": "Upload your customer keys to AWS CloudHS.",
        "correct": false
      },
      {
        "text": "Associate the Amazon EBS volume with AWS CloudHS.",
        "correct": false
      },
      {
        "text": "Re-mount the Amazon EBS volume.",
        "correct": false
      },
      {
        "text": "Create and mount a new, encrypted Amazon EBS volume. Move the data to the new volume. Delete the old Amazon EBS volume.",
        "correct": true
      },
      {
        "text": "Unmount the EBS volume. Toggle the encryption attribute to True. Re-mount the Amazon EBS volume.",
        "correct": false
      },
      {
        "text": "Snapshot the current Amazon EBS volume. Restore the snapshot to a new, encrypted Amazon EBS volume. Mount the Amazon EBS volume.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A user has launched one EC2 instance in the US West region. The user wants to access the RDS instance launched in the US East region from that EC2 instance. How can the user configure the access for that EC2 instance?",
    "options": [
      {
        "text": "Configure the IP range of the US West region instance as the ingress security rule of RDS.",
        "correct": true
      },
      {
        "text": "It is not possible to access RDS of the US East region from the US West region.",
        "correct": false
      },
      {
        "text": "Open the security group of the US West region in the RDS security group's ingress rule.",
        "correct": false
      },
      {
        "text": "Create an IAM role which has access to RDS and launch an instance in the US West region with it.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have been asked to build AWS infrastructure for disaster recovery for your local applications and within that you should use an AWS Storage Gateway as part of the solution. Which of the following best describes the function of an AWS Storage Gateway?",
    "options": [
      {
        "text": "Accelerates transferring large amounts of data between the AWS cloud and portable storage devices .",
        "correct": false
      },
      {
        "text": "A web service that speeds up distribution of your static and dynamic web content.",
        "correct": false
      },
      {
        "text": "Connects an on-premises software appliance with cloud-based storage to provide seamless and secure integration between your on-premises IT environment and AWS's storage infrastructure.",
        "correct": true
      },
      {
        "text": "Is a storage service optimized for infrequently used data, or 'cold data'.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "While creating an Amazon RDS DB, your first task is to set up a DB [...] that controls which IP address or EC2 instance can access your DB Instance.",
    "options": [
      {
        "text": "security token pool.",
        "correct": false
      },
      {
        "text": "security token.",
        "correct": false
      },
      {
        "text": "security pool.",
        "correct": false
      },
      {
        "text": "security group.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You need to import several hundred megabytes of data from a local Oracle database to an Amazon RDS DB instance. What does AWS recommend you use to accomplish this?",
    "options": [
      {
        "text": "Oracle export/import utilities.",
        "correct": false
      },
      {
        "text": "Oracle SQL Developer.",
        "correct": false
      },
      {
        "text": "Oracle Data Pump.",
        "correct": true
      },
      {
        "text": "DBMS_FILE_TRANSFER.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "In the context of AWS support, why must an EC2 instance be unreachable for 20 minutes rather than allowing customers to open tickets immediately?",
    "options": [
      {
        "text": "Because most reachability issues are resolved by automated processes in less than 20 minutes.",
        "correct": true
      },
      {
        "text": "Because all EC2 instances are unreachable for 20 minutes every day when AWS does routine maintenance.",
        "correct": false
      },
      {
        "text": "Because all EC2 instances are unreachable for 20 minutes when first launched.",
        "correct": false
      },
      {
        "text": "Because of all the reasons listed here.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "HTTP Query-based requests are HTTP requests that use the HTTP verb GET or POST and a Query parameter named [...].",
    "options": [
      {
        "text": "Action.",
        "correct": true
      },
      {
        "text": "Value.",
        "correct": false
      },
      {
        "text": "Reset.",
        "correct": false
      },
      {
        "text": "Retrieve.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A friend tells you he is being charged $100 a month to host his WordPress website, and you tell him you can move it to AWS for him and he will only pay a fraction of that, which makes him very happy. He then tells you he is being charged $50 a month for the domain, which is registered with the same people that set it up, and he asks if it's possible to move that to AWS as well. You tell him you aren't sure, but will look into it. Which of the following statements is true in regards to transferring domain names to AWS?",
    "options": [
      {
        "text": "You can't transfer existing domains to AWS.",
        "correct": false
      },
      {
        "text": "You can transfer existing domains into Amazon Route 53's management.",
        "correct": true
      },
      {
        "text": "You can transfer existing domains via AWS Direct Connect.",
        "correct": false
      },
      {
        "text": "You can transfer existing domains via AWS Import/Export.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "While creating the snapshots using the command line tools, which command should I be using?",
    "options": [
      {
        "text": "ec2-deploy-snapshot.",
        "correct": false
      },
      {
        "text": "ec2-fresh-snapshot.",
        "correct": false
      },
      {
        "text": "ec2-create-snapshot.",
        "correct": true
      },
      {
        "text": "ec2-new-snapshot.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "All Amazon EC2 instances are assigned two IP addresses at launch, out of which one can only be reached from within the Amazon EC2 network?",
    "options": [
      {
        "text": "Multiple IP address.",
        "correct": false
      },
      {
        "text": "Public IP address.",
        "correct": false
      },
      {
        "text": "Private IP address.",
        "correct": true
      },
      {
        "text": "Elastic IP Address.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "When an EC2 instance that is backed by an S3-based AMI is terminated, what happens to the data on the root volume?",
    "options": [
      {
        "text": "Data is automatically saved as an EBS snapshot.",
        "correct": false
      },
      {
        "text": "Data is automatically saved as an EBS volume.",
        "correct": false
      },
      {
        "text": "Data is unavailable until the instance is restarted.",
        "correct": false
      },
      {
        "text": "Data is automatically deleted.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You've created your first load balancer and have registered your EC2 instances with the load balancer. Elastic Load Balancing routinely performs health checks on all the registered EC2 instances and automatically distributes all incoming requests to the DNS name of your load balancer across your registered, healthy EC2 instances. By default, the load balancer uses the [...] protocol for checking the health of your instances.",
    "options": [
      {
        "text": "HTTPS.",
        "correct": false
      },
      {
        "text": "HTTP.",
        "correct": true
      },
      {
        "text": "ICMP.",
        "correct": false
      },
      {
        "text": "IPv6.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Amazon Elastic Load Balancing is used to manage traffic on a fleet of Amazon EC2 instances, distributing traffic to instances across all Availability Zones within a region. Elastic Load Balancing has all the advantages of an on-premises load balancer, plus several security benefits. Which of the following is not an advantage of ELB over an on-premise load balancer?",
    "options": [
      {
        "text": "ELB uses a four-tier, key-based architecture for encryption.",
        "correct": true
      },
      {
        "text": "ELB offers clients a single point of contact, and can also serve as the first line of defense against attacks on your network.",
        "correct": false
      },
      {
        "text": "ELB takes over the encryption and decryption work from the Amazon EC2 instances and manages it centrally on the load balancer.",
        "correct": false
      },
      {
        "text": "ELB supports end-to-end traffic encryption using TLS (previously SSL) on those networks that use secure HTTP (HTTPS) connections.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A web company is looking to implement an external payment service into their highly available application deployed in a VPC. Their application EC2 instances are behind a public facing ELB. Auto scaling is used to add additional instances as traffic increases. Under normal load the application runs 2 instances in the Auto Scaling group but at peak it can scale 3x in size. The application instances need to communicate with the payment service over the Internet which requires whitelisting of all public IP addresses used to communicate with it. A maximum of 4 whitelisting IP addresses are allowed at a time and can be added through an API. How should they architect their solution?",
    "options": [
      {
        "text": "Route payment requests through two NAT instances setup for High Availability and whitelist the Elastic IP addresses attached to the NAT instances.",
        "correct": true
      },
      {
        "text": "Whitelist the VPC Internet Gateway Public IP and route payment requests through the Internet\u00a0Gateway.",
        "correct": false
      },
      {
        "text": "Whitelist the ELB IP addresses and route payment requests from the Application servers through the ELB.",
        "correct": false
      },
      {
        "text": "Automatically assign public IP addresses to the application instances in the Auto Scaling group and run a script on boot that adds each instance's public IP address to the payment validation whitelist API.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are using Amazon SES as an email solution but are unsure of what its limitations are. Which statement below is correct in regards to that?",
    "options": [
      {
        "text": "New Amazon SES users who have received production access can send up to 1,000 emails per 24-hour period, at a maximum rate of 10 emails per second.",
        "correct": false
      },
      {
        "text": "Every Amazon SES sender has a the same set of sending limits.",
        "correct": false
      },
      {
        "text": "Sending limits are based on messages rather than on recipients.",
        "correct": false
      },
      {
        "text": "Every Amazon SES sender has a unique set of sending limits.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Your company is getting ready to do a major public announcement of a social media site on AWS. The website is running on EC2 instances deployed across multiple Availability Zones with a Multi-AZ RDS MySQL Extra Large DB Instance. The site performs a high number of small reads and writes per second and relies on an eventual consistency model. After comprehensive tests you discover that there is read contention on RDS MySQL. Which are the best approaches to meet these requirements? (Choose 2 answers)",
    "options": [
      {
        "text": "Deploy ElasticCache in-memory cache running in each Availability Zone.",
        "correct": true
      },
      {
        "text": "Implement sharding to distribute load to multiple RDS MySQL instances.",
        "correct": false
      },
      {
        "text": "Increase the RDS MySQL Instance size and Implement provisioned IOPS.",
        "correct": false
      },
      {
        "text": "Add an RDS MySQL read replica in each Availability Zone.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What does a 'Domain' refer to in Amazon SWF?",
    "options": [
      {
        "text": "A security group in which only tasks inside can communicate with each other.",
        "correct": false
      },
      {
        "text": "A special type of worker.",
        "correct": false
      },
      {
        "text": "A collection of related Workflows.",
        "correct": true
      },
      {
        "text": "The DNS record for the Amazon SWF service.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "The SQL Server [...] feature is an efficient means of copying data from a source database to your DB Instance. It writes the data that you specify to a data file, such as an ASCII file.",
    "options": [
      {
        "text": "bulk copy.",
        "correct": true
      },
      {
        "text": "group copy.",
        "correct": false
      },
      {
        "text": "dual copy.",
        "correct": false
      },
      {
        "text": "mass copy.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Any person or application that interacts with AWS requires security credentials. AWS uses these credentials to identify who is making the call and whether to allow the requested access. You have just set up a VPC network for a client and you are now thinking about the best way to secure this network. You set up a security group called vpcsecuritygroup. Which following statement is true in respect to the initial settings that will be applied to this security group if you choose to use the default settings for this group?",
    "options": [
      {
        "text": "Allow all inbound traffic and allow no outbound traffic.",
        "correct": false
      },
      {
        "text": "Allow no inbound traffic and allow all outbound traffic.",
        "correct": true
      },
      {
        "text": "Allow inbound traffic on port 80 only and allow all outbound traffic.",
        "correct": false
      },
      {
        "text": "Allow all inbound traffic and allow all outbound traffic.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which one of the below is not an AWS Storage Service?",
    "options": [
      {
        "text": "Amazon S3.",
        "correct": false
      },
      {
        "text": "Amazon Glacier.",
        "correct": false
      },
      {
        "text": "Amazon CloudFront.",
        "correct": true
      },
      {
        "text": "Amazon EBS.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are trying to launch an EC2 instance, however the instance seems to go into a terminated status immediately. What would probably not be a reason that this is happening?",
    "options": [
      {
        "text": "The AMI is missing a required part.",
        "correct": false
      },
      {
        "text": "The snapshot is corrupt.",
        "correct": false
      },
      {
        "text": "You need to create storage in EBS first.",
        "correct": true
      },
      {
        "text": "You've reached your volume limit.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company is building software on AWS that requires access to various AWS services. Which configuration should be used to ensure that AWS credentials (i.e., Access Key ID/Secret Access Key combination) are not compromised?",
    "options": [
      {
        "text": "Enable Multi-Factor Authentication for your AWS root account.",
        "correct": false
      },
      {
        "text": "Assign an IAM role to the Amazon EC2 instance.",
        "correct": true
      },
      {
        "text": "Store the AWS Access Key ID/Secret Access Key combination in software comments.",
        "correct": false
      },
      {
        "text": "Assign an IAM user to the Amazon EC2 Instance.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Can we attach an EBS volume to more than one EC2 instance at the same time?",
    "options": [
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": true
      },
      {
        "text": "Only EC2-optimized EBS volumes.",
        "correct": false
      },
      {
        "text": "Only in read mode.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You need to measure the performance of your EBS volumes as they seem to be under performing. You have come up with a measurement of 1,024 KB I/O but your colleague tells you that EBS volume performance is measured in IOPS. How many IOPS is equal to 1,024 KB I/O?",
    "options": [
      {
        "text": "16.",
        "correct": false
      },
      {
        "text": "256.",
        "correct": false
      },
      {
        "text": "8.",
        "correct": false
      },
      {
        "text": "4.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Your company produces customer commissioned one-of-a-kind skiing helmets combining high fashion with custom technical enhancements. Customers can show off their Individuality on the ski slopes and have access to head-up-displays. GPS rear-view cams and any other technical innovation they wish to embed in the helmet. The current manufacturing process is data rich and complex including assessments to ensure that the custom electronics and materials used to assemble the helmets are to the highest standards. Assessments are a mixture of human and automated assessments you need to add a new set of assessment to model the failure modes of the custom electronics using GPUs with CUDA, across a cluster of servers with low latency networking. What architecture would allow you to automate the existing process using a hybrid approach and ensure that the architecture can support the evolution of processes over time?",
    "options": [
      {
        "text": "Use AWS Data Pipeline to manage movement of data & meta-data and assessments Use an autoscaling group of G2 instances in a placement group.",
        "correct": false
      },
      {
        "text": "Use Amazon Simple Workflow (SWF) to manages assessments, movement of data & meta-data Use an auto-scaling group of G2 instances in a placement group.",
        "correct": true
      },
      {
        "text": "Use Amazon Simple Workflow (SWF) to manages assessments movement of data & meta-data Use an auto-scaling group of C3 instances with SR-IOV (Single Root 1/0 Virtualization).",
        "correct": false
      },
      {
        "text": "Use AWS data Pipeline to manage movement of data & meta-data and assessments use autoscaling group of C3 with SR-IOV (Single Root 1/0 virtualization).",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are designing Internet connectivity for your VPC. The Web servers must be available on the Internet. The application must have a highly available architecture. Which alternatives should you consider? (Choose 2 answers)",
    "options": [
      {
        "text": "Configure a NAT instance in your VPC Create a default route via the NAT instance and associate it with all subnets Configure a DNS A record that points to the NAT instance public IP address.",
        "correct": false
      },
      {
        "text": "Configure a CloudFront distribution and configure the origin to point to the private IP addresses of your Web servers Configure a Route 53 CNAME record to your CloudFront distribution.",
        "correct": false
      },
      {
        "text": "Place all your web servers behind EL8 Configure a Route 53 CNAME to point to the ELB DNS name.",
        "correct": true
      },
      {
        "text": "Assign EIPs to all web servers. Configure a Route 53 record set with all EIPs. With health checks and DNS failover.",
        "correct": true
      },
      {
        "text": "Configure ELB with an EIP Place all your Web servers behind ELB Configure a Route 53 A record that points to the EIP.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You need to configure an Amazon S3 bucket to serve static assets for your public-facing web application. Which methods ensure that all objects uploaded to the bucket are set to public read? (Choose 2 answers)",
    "options": [
      {
        "text": "Set permissions on the object to public read during upload.",
        "correct": true
      },
      {
        "text": "Configure the bucket ACL to set all objects to public read.",
        "correct": false
      },
      {
        "text": "Configure the bucket policy to set all objects to public read.",
        "correct": true
      },
      {
        "text": "Use AWS Identity and Access Management roles to set the bucket to public read.",
        "correct": false
      },
      {
        "text": "Amazon S3 objects default to public read, so no action is needed.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A major customer has asked you to set up his AWS infrastructure so that it will be easy to recover in the case of a disaster of some sort. Which of the following is important when thinking about being able to quickly launch resources in AWS to ensure business continuity in case of a disaster?",
    "options": [
      {
        "text": "Create and maintain AMIs of key servers where fast recovery is required.",
        "correct": false
      },
      {
        "text": "Regularly run your servers, test them, and apply any software updates and configuration changes.",
        "correct": false
      },
      {
        "text": "All items listed here are important when thinking about disaster recovery.",
        "correct": true
      },
      {
        "text": "Ensure that you have all supporting custom software packages available in AWS.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are developing a new mobile application and are considering storing user preferences in AWS. This would provide a more uniform cross-device experience to users using multiple mobile devices to access the application. The preference data for each user is estimated to be 50KB in size. Additionally, 5 million customers are expected to use the application on a regular basis. The solution needs to be cost-effective, highly available, scalable and secure. How would you design a solution to meet the above requirements?",
    "options": [
      {
        "text": "Setup an RDS MySQL instance in 2 Availability Zones to store the user preference data. Deploy a public facing application on a server in front of the database to manage security and access credentials.",
        "correct": false
      },
      {
        "text": "Setup a DynamoDB table with an item for each user having the necessary attributes to hold the user preferences. The mobile application will query the user preferences directly from the DynamoDB table. Utilize STS, Web Identity Federation, and DynamoDB Fine Grained Access Control to authenticate and authorize access.",
        "correct": true
      },
      {
        "text": "Setup an RDS MySQL instance with multiple read replicas in 2 Availability Zones to store the user preference data. The mobile application will query the user preferences from the read replicas. Leverage the MySQL user management and access privilege system to manage security and access credentials.",
        "correct": false
      },
      {
        "text": "Store the user preference data in S3. Setup a DynamoDB table with an item for each user and an item attribute pointing to the user's S3 object. The mobile application will retrieve the S3 URL from DynamoDB and then access the S3 object directly. Utilize STS, Web identity Federation, and S3 ACLs to authenticate and authorize access.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "In the Amazon RDS which uses the SQL Server engine, what is the maximum size for a Microsoft SQL Server DB Instance with SQL Server Express edition?",
    "options": [
      {
        "text": "10GB per DB.",
        "correct": true
      },
      {
        "text": "100GB per DB.",
        "correct": false
      },
      {
        "text": "2TB per DB.",
        "correct": false
      },
      {
        "text": "1TB per DB.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have deployed a web application targeting a global audience across multiple AWS Regions under the domain name.example.com. You decide to use Route 53 Latency-Based Routing to serve web requests to users from the region closest to the user. To provide business continuity in the event of server downtime you configure weighted record sets associated with two web servers in separate Availability Zones per region. During a DR test you notice that when you disable all web servers in one of the regions Route 53 does not automatically direct all users to the other region. What could be happening? (Choose 2 answers)",
    "options": [
      {
        "text": "Latency resource record sets cannot be used in combination with weighted resource record sets.",
        "correct": false
      },
      {
        "text": "You did not setup an HTTP health check for one or more of the weighted resource record sets associated with the disabled web servers.",
        "correct": true
      },
      {
        "text": "The value of the weight associated with the latency alias resource record set in the region with the disabled servers is higher than the weight for the other region.",
        "correct": false
      },
      {
        "text": "One of the two working web servers in the other region did not pass its HTTP health check.",
        "correct": false
      },
      {
        "text": "You did not set 'Evaluate Target Health' to 'Yes' on the latency alias resource record set associated with example com in the region where you disabled the servers.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Amazon EBS provides the ability to create backups of any Amazon EC2 volume into what is known as [...].",
    "options": [
      {
        "text": "snapshots.",
        "correct": true
      },
      {
        "text": "images.",
        "correct": false
      },
      {
        "text": "instance backups.",
        "correct": false
      },
      {
        "text": "mirrors.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You've been hired to enhance the overall security posture for a very large e-commerce site. They have a well architected multi-tier application running in a VPC that uses ELBs in front of both the web and the app tier with static assets served directly from S3. They are using a combination of RDS and DynamoDB for their dynamic data and then archiving nightly into S3 for further processing with EMR. They are concerned because they found questionable log entries and suspect someone is attempting to gain unauthorized access. Which approach provides a cost effective scalable mitigation to this kind of attack?",
    "options": [
      {
        "text": "Recommend that they lease space at a DirectConnect partner location and establish a 1G DirectConnect connection to their VPC. They would then establish Internet connectivity into their space, filter the traffic in hardware Web Application Firewall (WAF), and then pass the traffic through the DirectConnect connection into their application running in their VPC.",
        "correct": false
      },
      {
        "text": "Add previously identified hostile source IPs as an explicit INBOUND DENY NACL to the web tier sub net.",
        "correct": false
      },
      {
        "text": "Add a WAF tier by creating a new ELB and an AutoScaling group of EC2 Instances running a host based WAF. They would redirect Route 53 to resolve to the new WAF tier ELB. The WAF tier would then pass the traffic to the current web tier. The web tier Security Groups would be updated to only allow traffic from the WAF tier Security Group.",
        "correct": true
      },
      {
        "text": "Remove all but TLS 1.2 from the web tier ELB and enable Advanced Protocol Filtering. This will enable the ELB itself to perform WAF functionality.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are designing the network infrastructure for an application server in Amazon VPC. Users will access all the application instances from the Internet as well as from an on-premises network. The on-premises network is connected to your VPC over an AWS Direct Connect link. How would you design routing to meet the above requirements?",
    "options": [
      {
        "text": "Configure a single routing Table with a default route via the Internet gateway. Propagate a default route via BGP on the AWS Direct Connect customer router. Associate the routing table with all VPC subnets.",
        "correct": true
      },
      {
        "text": "Configure a single routing table with a default route via the internet gateway. Propagate specific routes for the on-premises networks via BGP on the AWS Direct Connect customer router. Associate the routing table with all VPC subnets.",
        "correct": false
      },
      {
        "text": "Configure a single routing table with two default routes: one to the internet via an Internet gateway, the other to the on-premises network via the VPN gateway. Use this routing table across all subnets in your VPC.",
        "correct": false
      },
      {
        "text": "Configure two routing tables: one that has a default route via the Internet gateway and another that has a default route via the VPN gateway. Associate both routing tables with each VPC subnet.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have multiple VPN connections and want to provide secure communication between sites using the AWS VPN CloudHub. Which statement is the most accurate in describing what you must do to set this up correctly?",
    "options": [
      {
        "text": "Create a virtual private gateway with multiple customer gateways, each with unique Border Gateway Protocol (BGP) Autonomous System Numbers (ASNs).",
        "correct": true
      },
      {
        "text": "Create a virtual private gateway with multiple customer gateways, each with a unique set of keys.",
        "correct": false
      },
      {
        "text": "Create a virtual public gateway with multiple customer gateways, each with a unique Private subnet.",
        "correct": false
      },
      {
        "text": "Create a virtual private gateway with multiple customer gateways, each with unique subnet id.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A user is aware that a huge download is occurring on his instance. He has already set the Auto Scaling policy to increase the instance count when the network I/O increases beyond a certain limit. How can the user ensure that this temporary event does not result in scaling?",
    "options": [
      {
        "text": "The network I/O are not affected during data download.",
        "correct": false
      },
      {
        "text": "The policy cannot be set on the network I/O.",
        "correct": false
      },
      {
        "text": "There is no way the user can stop scaling as it is already configured.",
        "correct": false
      },
      {
        "text": "Suspend scaling.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "The Amazon EC2 web service can be accessed using the [...] web services messaging protocol. This interface is described by a Web Services Description Language (WSDL) document.",
    "options": [
      {
        "text": "SOAP.",
        "correct": true
      },
      {
        "text": "DCOM.",
        "correct": false
      },
      {
        "text": "CORBA.",
        "correct": false
      },
      {
        "text": "XML-RPC.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which of the following are true regarding encrypted Amazon Elastic Block Store (EBS) volumes? (Choose 2 answers)",
    "options": [
      {
        "text": "Supported on all Amazon EBS volume types.",
        "correct": true
      },
      {
        "text": "Snapshots are automatically encrypted.",
        "correct": true
      },
      {
        "text": "Available to all instance types.",
        "correct": false
      },
      {
        "text": "Existing volumes can be encrypted.",
        "correct": false
      },
      {
        "text": "Shared volumes can be encrypted.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Is Federated Storage Engine currently supported by Amazon RDS for MySQL?",
    "options": [
      {
        "text": "Only for Oracle RDS instances.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": true
      },
      {
        "text": "Only in VPC.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "While creating the snapshots using the API, which Action should I be using?",
    "options": [
      {
        "text": "MakeSnapShot.",
        "correct": false
      },
      {
        "text": "FreshSnapshot.",
        "correct": false
      },
      {
        "text": "DeploySnapshot.",
        "correct": false
      },
      {
        "text": "CreateSnapshot.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A customer needs to capture all client connection information from their load balancer every five minutes. The company wants to use this data for analyzing traffic patterns and troubleshooting their applications. Which of the following options meets the customer requirements?",
    "options": [
      {
        "text": "Enable AWS CloudTrail for the load balancer.",
        "correct": true
      },
      {
        "text": "Enable access logs on the load balancer.",
        "correct": false
      },
      {
        "text": "Install the Amazon CloudWatch Logs agent on the load balancer.",
        "correct": false
      },
      {
        "text": "Enable Amazon CloudWatch metrics on the load balancer.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Will my standby RDS instance be in the same Region as my primary?",
    "options": [
      {
        "text": "Only for Oracle RDS types.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "Only if configured at launch.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "If I want my instance to run on a single-tenant hardware, which value do I have to set the instance's tenancy attribute to?",
    "options": [
      {
        "text": "Dedicated.",
        "correct": true
      },
      {
        "text": "Isolated.",
        "correct": false
      },
      {
        "text": "One.",
        "correct": false
      },
      {
        "text": "Reserved.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Can the string value of 'Key' be prefixed with :aws:'?",
    "options": [
      {
        "text": "Only in GovCloud.",
        "correct": false
      },
      {
        "text": "Only for S3 not EC2.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A user wants to increase the durability and availability of the EBS volume. Which of the below mentioned actions should he perform?",
    "options": [
      {
        "text": "Take regular snapshots.",
        "correct": true
      },
      {
        "text": "Create an AM.",
        "correct": false
      },
      {
        "text": "Create EBS with higher capacity.",
        "correct": false
      },
      {
        "text": "Access EBS regularly.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What does Amazon RDS stand for?",
    "options": [
      {
        "text": "Regional Data Server.",
        "correct": false
      },
      {
        "text": "Relational Database Service.",
        "correct": true
      },
      {
        "text": "Nothing.",
        "correct": false
      },
      {
        "text": "Regional Database Service.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have been asked to set up monitoring of your network and you have decided that Cloudwatch would be the best service to use. Amazon CloudWatch monitors your Amazon Web Services (AWS) resources and the applications you run on AWS in real-time. You can use CloudWatch to collect and track metrics, which are the variables you want to measure for your resources and applications. Which of the following items listed can AWS Cloudwatch monitor?",
    "options": [
      {
        "text": "Log files your applications generate.",
        "correct": false
      },
      {
        "text": "All of the items listed on this page.",
        "correct": true
      },
      {
        "text": "System-wide visibility into resource utilization, application performance, and operational health.",
        "correct": false
      },
      {
        "text": "Custom metrics generated by your applications and services.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "What is the maximum write throughput I can provision for a single Dynamic DB table?",
    "options": [
      {
        "text": "1,000 write capacity units.",
        "correct": false
      },
      {
        "text": "100,000 write capacity units.",
        "correct": false
      },
      {
        "text": "Dynamic DB is designed to scale without limits, but if you go beyond 10,000 you have to contact AWS first.",
        "correct": true
      },
      {
        "text": "10,000 write capacity units.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Do Amazon EBS volumes persist independently from the running life of an Amazon EC2 instance?",
    "options": [
      {
        "text": "Yes, they do but only if they are detached from the instance.",
        "correct": false
      },
      {
        "text": "No, you cannot attach EBS volumes to an instance.",
        "correct": false
      },
      {
        "text": "No, they are dependent.",
        "correct": false
      },
      {
        "text": "Yes, they do.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What is a Security Group?",
    "options": [
      {
        "text": "None of these.",
        "correct": false
      },
      {
        "text": "A list of users that can access Amazon EC2 instances.",
        "correct": false
      },
      {
        "text": "An Access Control List (ACL) for AWS resources.",
        "correct": false
      },
      {
        "text": "A firewall for inbound traffic, built-in around every Amazon EC2 instance.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You need to set up a high level of security for an Amazon Relational Database Service (RDS) you have just built in order to protect the confidential information stored in it. What are all the possible security groups that RDS uses?",
    "options": [
      {
        "text": "DB security groups, VPC security groups, and EC2 security groups.",
        "correct": true
      },
      {
        "text": "DB security groups only.",
        "correct": false
      },
      {
        "text": "EC2 security groups only.",
        "correct": false
      },
      {
        "text": "VPC security groups, and EC2 security groups.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "In the 'Detailed' monitoring data available for your Amazon EBS volumes, Provisioned IOPS volumes automatically send [...] minute metrics to Amazon CloudWatch.",
    "options": [
      {
        "text": "3.",
        "correct": false
      },
      {
        "text": "1.",
        "correct": true
      },
      {
        "text": "5.",
        "correct": false
      },
      {
        "text": "2.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "You are looking at ways to improve some existing infrastructure as it seems a lot of engineering resources are being taken up with basic management and monitoring tasks and the costs seem to be excessive. You are thinking of deploying Amazon ElasticCache to help. Which of the following statements is true in regards to ElasticCache?",
    "options": [
      {
        "text": "You can improve load and response times to user actions and queries however the cost associated with scaling web applications will be more.",
        "correct": false
      },
      {
        "text": "You can't improve load and response times to user actions and queries but you can reduce the cost associated with scaling web applications.",
        "correct": false
      },
      {
        "text": "You can improve load and response times to user actions and queries however the cost associated with scaling web applications will remain the same.",
        "correct": false
      },
      {
        "text": "You can improve load and response times to user actions and queries and also reduce the cost associated with scaling web applications.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A customer needs corporate IT governance and cost oversight of all AWS resources consumed by its divisions. The divisions want to maintain administrative control of the discrete AWS resources they consume and keep those resources separate from the resources of other divisions. Which of the following options, when used together will support the autonomy/control of divisions while enabling corporate IT to maintain governance and cost oversight? (Choose 2 answers)",
    "options": [
      {
        "text": "Use AWS Consolidated Billing and disable AWS root account access for the child accounts.",
        "correct": false
      },
      {
        "text": "Enable IAM cross-account access for all corporate IT administrators in each child account.",
        "correct": false
      },
      {
        "text": "Create separate VPCs for each division within the corporate IT AWS account.",
        "correct": false
      },
      {
        "text": "Use AWS Consolidated Billing to link the divisions' accounts to a parent corporate account.",
        "correct": true
      },
      {
        "text": "Write all child AWS CloudTrail and Amazon CloudWatch logs to each child account's Amazon S3 'Log' bucket.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "After creating a new IAM user which of the following must be done before they can successfully make API calls?",
    "options": [
      {
        "text": "Add a password to the user.",
        "correct": false
      },
      {
        "text": "Enable Multi-Factor Authentication for the user.",
        "correct": false
      },
      {
        "text": "Assign a Password Policy to the user.",
        "correct": false
      },
      {
        "text": "Create a set of Access Keys for the user.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A friend wants you to set up a small BitTorrent storage area for him on Amazon S3. You tell him it is highly unlikely that AWS would allow such a thing in their infrastructure. However you decide to investigate. Which of the following statements best describes using BitTorrent with Amazon S3?",
    "options": [
      {
        "text": "Amazon S3 does not support the BitTorrent protocol because it is used for pirated software.",
        "correct": false
      },
      {
        "text": "You can use the BitTorrent protocol but only for objects that are less than 100 GB in size.",
        "correct": false
      },
      {
        "text": "You can use the BitTorrent protocol but you need to ask AWS for specific permissions first.",
        "correct": false
      },
      {
        "text": "You can use the BitTorrent protocol but only for objects that are less than 5 GB in size.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "IAM's Policy Evaluation Logic always starts with a default [...] for every request, except for those that use the AWS account's root security credentials?",
    "options": [
      {
        "text": "Permit.",
        "correct": false
      },
      {
        "text": "Deny.",
        "correct": true
      },
      {
        "text": "Cancel.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have been given a scope to deploy some AWS infrastructure for a large organization. The requirements are that you will have a lot of EC2 instances but may need to add more when the average utilization of your Amazon EC2 fleet is high and conversely remove them when CPU utilization is low. Which AWS services would be best to use to accomplish this?",
    "options": [
      {
        "text": "Auto Scaling, Amazon CloudWatch and AWS Elastic Beanstalk.",
        "correct": false
      },
      {
        "text": "Auto Scaling, Amazon CloudWatch and Elastic Load Balancing.",
        "correct": true
      },
      {
        "text": "Amazon CloudFront, Amazon CloudWatch and Elastic Load Balancing.",
        "correct": false
      },
      {
        "text": "AWS Elastic Beanstalk, Amazon CloudWatch and Elastic Load Balancing.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "When does the billing of an Amazon EC2 system begin?",
    "options": [
      {
        "text": "It starts when the Status column for your distribution changes from Creating to Deployed.",
        "correct": false
      },
      {
        "text": "It starts as soon as you click the create instance option on the main EC2 console.",
        "correct": false
      },
      {
        "text": "It starts when your instance reaches 720 instance hours.",
        "correct": false
      },
      {
        "text": "It starts when Amazon EC2 initiates the boot sequence of an AMI instance.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A user is storing a large number of objects on AWS S3. The user wants to implement the search functionality among the objects. How can the user achieve this?",
    "options": [
      {
        "text": "Use the indexing feature of S3.",
        "correct": false
      },
      {
        "text": "Tag the objects with the metadata to search on that.",
        "correct": false
      },
      {
        "text": "Use the query functionality of S3.",
        "correct": false
      },
      {
        "text": "Make your own DB system which stores the S3 metadata for the search functionality.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A corporate web application is deployed within an Amazon Virtual Private Cloud (VPC) and is connected to the corporate data center via an IPsec VPN. The application must authenticate against the on-premises LDAP server. After authentication, each logged-in user can only access an Amazon Simple Storage Space (S3) keyspace specific to that user. Which two approaches can satisfy these objectives? (Choose 2 answers)",
    "options": [
      {
        "text": "Develop an identity broker that authenticates against IAM security Token service to assume an IAM role in order to get temporary AWS security credentials. The application calls the identity broker to get AWS temporary security credentials with access to the appropriate S3 bucket.",
        "correct": false
      },
      {
        "text": "The application authenticates against LDAP and retrieves the name of an IAM role associated with the user. The application then calls the IAM Security Token Service to assume that IAM role. The application can use the temporary credentials to access the appropriate S3 bucket.",
        "correct": true
      },
      {
        "text": "Develop an identity broker that authenticates against LDAP and then calls IAM Security Token Service to get IAM federated user credentials. The application calls the identity broker to get IAM federated user credentials with access to the appropriate S3 bucket.",
        "correct": true
      },
      {
        "text": "The application authenticates against LDAP. The application then calls the AWS identity and Access Management (IAM) Security service to log in to IAM using the LDAP credentials. The application can use the IAM temporary credentials to access the appropriate S3 bucket.",
        "correct": false
      },
      {
        "text": "The application authenticates against IAM Security Token Service using the LDAP credentials. The application uses those temporary AWS security credentials to access the appropriate S3 bucket.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A group can contain many users. Can a user belong to multiple groups?",
    "options": [
      {
        "text": "Yes always.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "Yes but only if they are using two factor authentication.",
        "correct": false
      },
      {
        "text": "Yes but only in VPC.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Does Dynamo DB support in-place atomic updates?",
    "options": [
      {
        "text": "It is not defined.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "It does support in-place non-atomic updates.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Can you move a Reserved Instance from one Availability Zone to another?",
    "options": [
      {
        "text": "Yes, but each Reserved Instance is associated with a specific Region that cannot be changed.",
        "correct": true
      },
      {
        "text": "Yes, only in US-West-2.",
        "correct": false
      },
      {
        "text": "Yes, only in US-East-1.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You want to establish a dedicated network connection from your premises to AWS in order to save money by transferring data directly to AWS rather than through your internet service provider. You are sure there must be some other benefits beyond cost savings. Which of the following statements would be the best choice to put your client's mind at rest?",
    "options": [
      {
        "text": "Different instances running on the same physical machine are isolated from each other via a 256-bit Advanced Encryption Standard (AES-256).",
        "correct": false
      },
      {
        "text": "Different instances running on the same physical machine are isolated from each other via the Xen hypervisor and via a 256-bit Advanced Encryption Standard (AES-256).",
        "correct": false
      },
      {
        "text": "Different instances running on the same physical machine are isolated from each other via the Xen hypervisor.",
        "correct": true
      },
      {
        "text": "Different instances running on the same physical machine are isolated from each other via IAM permissions.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Can I detach the primary (ethO) network interface when the instance is running or stopped?",
    "options": [
      {
        "text": "Yes, You can.",
        "correct": false
      },
      {
        "text": "No. You cannot.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have launched an Amazon Elastic Compute Cloud (EC2) instance into a public subnet with a primary private I P address assigned, an internet gateway is attached to the VPC, and the public route table is configured to send all Internet-based traffic to the Internet gateway. The instance security group is set to allow all outbound traffic but cannot access the internet. Why is the Internet unreachable from this instance?",
    "options": [
      {
        "text": "The instance does not have a public IP address.",
        "correct": true
      },
      {
        "text": "The internet gateway security group must allow all outbound traffic.",
        "correct": false
      },
      {
        "text": "The instance security group must allow all inbound traffic.",
        "correct": false
      },
      {
        "text": "The instance 'Source/Destination check' property must be enabled.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which of the following statements best describes the differences between Elastic Beanstalk and CloudFormation?",
    "options": [
      {
        "text": "Elastic Beanstalk uses Elastic load balancing and CloudFormation doesn't.",
        "correct": false
      },
      {
        "text": "CloudFormation is faster in deploying applications than Elastic Beanstalk.",
        "correct": false
      },
      {
        "text": "Elastic Beanstalk is faster in deploying applications than CloudFormation.",
        "correct": false
      },
      {
        "text": "CloudFormation is much more powerful than Elastic Beanstalk, because you can actually design and script custom resources.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "It is advised that you watch the Amazon CloudWatch [...] metric (available via the AWS Management Console or Amazon Cloud Watch APIs) carefully and recreate the Read Replica should it fall behind due to replication errors.",
    "options": [
      {
        "text": "Write Lag.",
        "correct": false
      },
      {
        "text": "Read Replica.",
        "correct": false
      },
      {
        "text": "Replica Lag.",
        "correct": true
      },
      {
        "text": "Single Replica.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Your application provides data transformation services. Files containing data to be transformed are first uploaded to Amazon S3 and then transformed by a fleet of spot EC2 instances. Fi les submitted by your premium customers must be transformed with the highest priority. How should you implement such a system?",
    "options": [
      {
        "text": "Use a DynamoDB table with an attribute defining the priority level. Transformation instances will scan the table for tasks, sorting the results by priority level.",
        "correct": false
      },
      {
        "text": "Use Route 53 latency based-routing to send high priority tasks to the closest transformation instances.",
        "correct": false
      },
      {
        "text": "Use two SQS queues, one for high priority messages, the other for default priority. Transformation instances first poll the high priority queue; if there is no message, they poll the default priority queue.",
        "correct": true
      },
      {
        "text": "Use a single SQS queue. Each message contains the priority level. Transformation instances poll high-priority messages first.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "True or False: When you view the block device mapping for your instance, you can see only the EBS volumes, not the instance store volumes.",
    "options": [
      {
        "text": "Depends on the instance type.",
        "correct": false
      },
      {
        "text": "False.",
        "correct": false
      },
      {
        "text": "Depends on whether you use API call.",
        "correct": false
      },
      {
        "text": "True.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Does AWS CloudFormation support Amazon EC2 tagging?",
    "options": [
      {
        "text": "Yes, AWS CloudFormation supports Amazon EC2 tagging.",
        "correct": true
      },
      {
        "text": "No, CloudFormation doesn't support any tagging.",
        "correct": false
      },
      {
        "text": "No, it doesn't support Amazon EC2 tagging.",
        "correct": false
      },
      {
        "text": "It depends if the Amazon EC2 tagging has been defined in the template.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "If I modify a DB Instance or the DB parameter group associated with the instance, should I reboot the instance for the changes to take effect?",
    "options": [
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "If you are using Amazon RDS Provisioned IOPS storage with MySQL and Oracle database engines, you can scale the throughput of your database Instance by specifying the IOPS rate from [...].",
    "options": [
      {
        "text": "1,000 to 100,000.",
        "correct": false
      },
      {
        "text": "100 to 1,000.",
        "correct": false
      },
      {
        "text": "10,000 to 100,000.",
        "correct": false
      },
      {
        "text": "1,000 to 10,000.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "To specify a resource in a policy statement, in Amazon EC2, can you use its Amazon Resource Name (ARN)?",
    "options": [
      {
        "text": "Yes, you can.",
        "correct": true
      },
      {
        "text": "No, you can't because EC2 is not related to AR",
        "correct": false
      },
      {
        "text": "No, you can't because you can't specify a particular Amazon EC2 resource in an IAM policy.",
        "correct": false
      },
      {
        "text": "Yes, you can but only for the resources that are not affected by the action.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "An enterprise wants to use a third-party SaaS application. The SaaS application needs to have access to issue several API commands to discover Amazon EC2 resources running within the enterprise's account The enterprise has internal security policies that require any outside access to their environment must conform to the principles of least privilege and there must be controls in place to ensure that the credentials used by the 5aa5 vendor cannot be used by any other third party. Which of the following would meet all of these conditions?",
    "options": [
      {
        "text": "From the AWS Management Console, navigate to the Security Credentials page and retrieve the access and secret key for your account.",
        "correct": false
      },
      {
        "text": "Create an IAM user within the enterprise account assign a user policy to the IAM user that allows only the actions required by the SaaS application create a new access and secret key for the user and provide these credentials to the 5aa5 provider.",
        "correct": false
      },
      {
        "text": "Create an IAM role for cross-account access allows the SaaS provider's account to assume the role and assign it a policy that allows only the actions required by the SaaS application.",
        "correct": true
      },
      {
        "text": "Create an IAM role for EC2 instances, assign it a policy that allows only the actions required for the SaaS application to work. Provide the role ARN to the SaaS provider to use when launching their application instances.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "By default what are ENIs that are automatically created and attached to instances using the EC2 console set to do when the attached instance terminates?",
    "options": [
      {
        "text": "Remain as is.",
        "correct": false
      },
      {
        "text": "Terminate.",
        "correct": true
      },
      {
        "text": "Hibernate.",
        "correct": false
      },
      {
        "text": "Pause.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "In EC2, what happens to the data in an instance store if an instance reboots (either intentionally or unintentionally)?",
    "options": [
      {
        "text": "Data is deleted from the instance store for security reasons.",
        "correct": false
      },
      {
        "text": "Data persists in the instance store.",
        "correct": true
      },
      {
        "text": "Data is partially present in the instance store.",
        "correct": false
      },
      {
        "text": "Data in the instance store will be lost.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are designing a social media site and are considering how to mitigate distributed denial-of service (DDoS) attacks. Which of the below are viable mitigation techniques? (Choose 3 answers)",
    "options": [
      {
        "text": "Add multiple elastic network interfaces (ENis) to each EC2 instance to increase the network bandwidth.",
        "correct": false
      },
      {
        "text": "Use dedicated instances to ensure that each instance has the maximum performance possible.",
        "correct": false
      },
      {
        "text": "Use an Amazon CloudFront distribution for both static and dynamic content.",
        "correct": true
      },
      {
        "text": "Use an Elastic Load Balancer with auto scaling groups at the web. App and Amazon Relational Database Service (RDS) tiers.",
        "correct": true
      },
      {
        "text": "Add alert Amazon CloudWatch to look for high Network in and CPU utilization.",
        "correct": true
      },
      {
        "text": "Create processes and capabilities to quickly add and remove rules to the instance OS firewall.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "In Amazon CloudFront, if you use Amazon EC2 instances and other custom origins with CloudFront, it is recommended to [...].",
    "options": [
      {
        "text": "not use Elastic Load Balancing.",
        "correct": false
      },
      {
        "text": "restrict Internet communication to private instances while allowing outgoing traffic.",
        "correct": false
      },
      {
        "text": "enable access key rotation for CloudWatch metrics.",
        "correct": false
      },
      {
        "text": "specify the URL of the load balancer for the domain name of your origin server.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Which of the following statements is true regarding attaching network interfaces to your instances in your VPC?",
    "options": [
      {
        "text": "You can attach 5 ENIs per instance type.",
        "correct": false
      },
      {
        "text": "You can attach as many ENIs as you want.",
        "correct": false
      },
      {
        "text": "The number of ENIs you can attach varies by instance type.",
        "correct": true
      },
      {
        "text": "You can attach 100 ENIs total regardless of instance type.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What is the reason for this?",
    "options": [
      {
        "text": "For security reasons.",
        "correct": false
      },
      {
        "text": "Hardware restrictions.",
        "correct": false
      },
      {
        "text": "Public (IPV4) internet addresses are a scarce resource.",
        "correct": true
      },
      {
        "text": "There are only 5 network interfaces per instance.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Can a 'user' be associated with multiple AWS accounts?",
    "options": [
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have an application running on an Amazon Elastic Compute Cloud instance, that uploads 5 GB video objects to Amazon Simple Storage Service (S3). Video uploads are taking longer than expected, resulting in poor application performance. Which method will help improve performance of your application?",
    "options": [
      {
        "text": "Enable enhanced networking.",
        "correct": false
      },
      {
        "text": "Use Amazon S3 multipart upload.",
        "correct": true
      },
      {
        "text": "Leveraging Amazon CloudFront, use the HTTP POST method to reduce latency.",
        "correct": false
      },
      {
        "text": "Use Amazon Elastic Block Store Provisioned IOPs and use an Amazon EBS-optimized instance.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "You have been given a scope to set up an AWS Media Sharing Framework for a new start up photo sharing company similar to flickr. The first thing that comes to mind about this is that it will obviously need a huge amount of persistent data storage for this framework. Which of the following storage options would be appropriate for persistent storage?",
    "options": [
      {
        "text": "Amazon Glacier or Amazon S3.",
        "correct": false
      },
      {
        "text": "Amazon Glacier or AWS Import/Export.",
        "correct": false
      },
      {
        "text": "AWS Import/Export or Amazon CloudFront.",
        "correct": false
      },
      {
        "text": "Amazon EBS volumes or Amazon S3.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You need a persistent and durable storage to trace call activity of an IVR (Interactive Voice Response) system. Call duration is mostly in the 2-3 minutes timeframe. Each traced call can be either active or terminated. An external application needs to know each minute the list of currently active calls, which are usually a few calls/second. Put once per month there is a periodic peak up to 1000 calls/second for a few hours. The system is open 24/7 and any downtime should be avoided. Historical data is periodically archived to files. Cost saving is a priority for this project. What database implementation would better fit this scenario, keeping costs as low as possible?",
    "options": [
      {
        "text": "Use RDS Multi-AZ with two tables, one for 'Active calls' and one for 'Terminated calls'. in this way the 'Active calls' table is always small and effective to access.",
        "correct": true
      },
      {
        "text": "Use DynamoDB with a 'Calls' table and a Global Secondary Index on a 'lsActive' attribute that is present for active calls only in this way the Global Secondary index is sparse and more effective.",
        "correct": false
      },
      {
        "text": "Use DynamoDB with a 'Calls' table and a Global secondary index on a 'State' attribute that can equal to 'active' or 'terminated' in this way the Global Secondary index can be used for all Items in the table.",
        "correct": false
      },
      {
        "text": "Use RDS Multi-AZ with a 'CALLS' table and an Indexed 'STATE* field that can be equal to 'ACTIVE' or 'TERMINATED' in this way the SOL query Is optimized by the use of the Index.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "If you have chosen Multi-AZ deployment, in the event of a planned or unplanned outage of your primary DB Instance, Amazon RDS automatically switches to the standby replica. The automatic failover mechanism simply changes the record of the main DB Instance to point to the standby DB Instance.",
    "options": [
      {
        "text": "DNAME.",
        "correct": false
      },
      {
        "text": "CNAME.",
        "correct": true
      },
      {
        "text": "TXT.",
        "correct": false
      },
      {
        "text": "MX.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "All Amazon EC2 instances are assigned two IP addresses at launch. Which are those?",
    "options": [
      {
        "text": "2 Elastic IP addresses.",
        "correct": false
      },
      {
        "text": "A private IP address and an Elastic IP address.",
        "correct": false
      },
      {
        "text": "A public IP address and an Elastic IP address.",
        "correct": false
      },
      {
        "text": "A private IP address and a public IP address.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You need to pass a custom script to new Amazon Linux instances created in your Auto Scaling group. Which feature allows you to accomplish this?",
    "options": [
      {
        "text": "User data.",
        "correct": true
      },
      {
        "text": "EC2Config service.",
        "correct": false
      },
      {
        "text": "IAM roles.",
        "correct": false
      },
      {
        "text": "AWS Config.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A customer wants to track access to their Amazon Simple Storage Service (S3) buckets and also use this information for their internal security and access audits. Which of the following will meet the Customer requirement?",
    "options": [
      {
        "text": "Enable AWS CloudTrail to audit all Amazon S3 bucket access.",
        "correct": true
      },
      {
        "text": "Enable server access logging for all required Amazon S3 buckets.",
        "correct": false
      },
      {
        "text": "Enable the Requester Pays option to track access via AWS Billing.",
        "correct": false
      },
      {
        "text": "Enable Amazon S3 event notifications for Put and Post.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which DNS name can only be resolved within Amazon EC2?",
    "options": [
      {
        "text": "Public DNS name.",
        "correct": false
      },
      {
        "text": "Internal DNS name.",
        "correct": true
      },
      {
        "text": "External DNS name.",
        "correct": false
      },
      {
        "text": "Global DNS name.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "An AWS customer is deploying an application that is composed of an AutoScaling group of EC2 Instances. The customers security policy requires that every outbound connection from these instances to any other service within the customers Virtual Private Cloud must be authenticated using a unique x 509 certificate that contains the specific instance-id. In addition an x 509 certificates must be designed by the customer's Key management service in order to be trusted for authentication. Which of the following configurations will support these requirements?",
    "options": [
      {
        "text": "Configure an IAM Role that grants access to an Amazon S3 object containing a signed certificate and configure the Auto Scaling group to launch instances with this role Have the instances bootstrap get the certificate from Amazon S3 upon first boot.",
        "correct": false
      },
      {
        "text": "Embed a certificate into the Amazon Machine Image that is used by the Auto Scaling group Have the launched instances generate a certificate signature request with the instance's assigned instance- id to the Key management service for signature.",
        "correct": false
      },
      {
        "text": "Configure the Auto Scaling group to send an SNS notification of the launch of a new instance to the trusted key management service. Have the Key management service generate a signed certificate and send it directly to the newly launched instance.",
        "correct": true
      },
      {
        "text": "Configure the launched instances to generate a new certificate upon first boot Have the Key management service poll the AutoScaling group for associated instances and send new instances a certificate signature that contains the specific instance-id.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company is storing data on Amazon Simple Storage Service (S3). The company's security policy mandates that data is encrypted at rest. Which of the following methods can achieve this? (Choose 3 answers)",
    "options": [
      {
        "text": "Use Amazon S3 server-side encryption with AWS Key Management Service managed keys.",
        "correct": true
      },
      {
        "text": "Use Amazon S3 server-side encryption with customer-provided keys.",
        "correct": true
      },
      {
        "text": "Use Amazon S3 server-side encryption with EC2 key pair.",
        "correct": false
      },
      {
        "text": "Use Amazon S3 bucket policies to restrict access to the data at rest.",
        "correct": false
      },
      {
        "text": "Encrypt the data on the client-side before ingesting to Amazon S3 using their own master key.",
        "correct": true
      },
      {
        "text": "Use SSL to encrypt the data while in transit to Amazon S3.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "In Amazon EC2, you are billed instance-hours when [...].",
    "options": [
      {
        "text": "your EC2 instance is in a running state.",
        "correct": true
      },
      {
        "text": "the instance exits from Amazon S3 console.",
        "correct": false
      },
      {
        "text": "your instance still exits the EC2 console.",
        "correct": false
      },
      {
        "text": "EC2 instances stop.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Which of the below mentioned options is a possible solution to avoid any security threat?",
    "options": [
      {
        "text": "Use the IAM based single sign between the AWS resources and the organization application.",
        "correct": false
      },
      {
        "text": "Use the IAM role and assign it to the instance.",
        "correct": true
      },
      {
        "text": "Since the application is hosted on EC2, it does not need credentials to access S3.",
        "correct": false
      },
      {
        "text": "Use the 509 certificates instead of the access and the secret access keys.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "In Amazon EC2 Container Service components, what is the name of a logical grouping of container instances on which you can place tasks?",
    "options": [
      {
        "text": "A cluster.",
        "correct": true
      },
      {
        "text": "A container instance.",
        "correct": false
      },
      {
        "text": "A container.",
        "correct": false
      },
      {
        "text": "A task definition.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are looking to migrate your Development (Dev) and Test environments to AWS. You have decided to use separate AWS accounts to host each environment. You plan to link each accounts bill to a Master AWS account using Consolidated Billing. To make sure you Keep within budget you would like to implement a way for administrators in the Master account to have access to stop, delete and/or terminate resources in both the Dev and Test accounts. Identify which option will allow you to achieve this goal.",
    "options": [
      {
        "text": "Create IAM users in the Master account with full Admin permissions. Create cross-account roles in the Dev and Test accounts that grant the Master account access to the resources in the account by inheriting permissions from the Master account.",
        "correct": false
      },
      {
        "text": "Create IAM users and a cross-account role in the Master account that grants full Admin permissions to the Dev and Test accounts.",
        "correct": false
      },
      {
        "text": "Create IAM users in the Master account Create cross-account roles in the Dev and Test accounts that have full Admin permissions and grant the Master.",
        "correct": true
      },
      {
        "text": "Link the accounts using Consolidated Billing. This will give IAM users in the Master account access to resources in the Dev and Test accounts.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "What will be the status of the snapshot until the snapshot is complete?",
    "options": [
      {
        "text": "Running.",
        "correct": false
      },
      {
        "text": "Working.",
        "correct": false
      },
      {
        "text": "Progressing.",
        "correct": false
      },
      {
        "text": "Pending.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A customer is running a multi-tier web application farm in a virtual private cloud (VPC) that is not connected to their corporate network. They are connecting to the VPC over the Internet to manage all of their Amazon EC2 instances running in both the public and private subnets. They have only authorized the bastion-security-group with Microsoft Remote Desktop Protocol (RDP) access to the application instance security groups, but the company wants to further limit administrative access to all of the instances in the VPC. Which of the following Bastion deployment scenarios will meet this requirement?",
    "options": [
      {
        "text": "Deploy a Windows Bastion host on the corporate network that has RDP access to all instances in the VP.",
        "correct": false
      },
      {
        "text": "Deploy a Windows Bastion host with an Elastic IP address in the public subnet and allow SSH access to the bastion from anywhere.",
        "correct": false
      },
      {
        "text": "Deploy a Windows Bastion host with an Elastic IP address in the private subnet, and restrict RDP access to the bastion from only the corporate public IP addresses.",
        "correct": true
      },
      {
        "text": "Deploy a Windows Bastion host with an auto-assigned Public IP address in the public subnet, and allow RDP access to the bastion from only the corporate public IP addresses.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "True or False: Common points of failures like generators and cooling equipment are shared across Availability Zones.",
    "options": [
      {
        "text": "True.",
        "correct": false
      },
      {
        "text": "False.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company is building a voting system for a popular TV show. Viewers will watch the performances then visit the show's website to vote for their favorite performer. It is expected that in a short period of time after the show has finished the site will receive millions of visitors. The visitors will first login to the site using their Amazon.com credentials and then submit their vote. After the voting is completed the page will display the vote totals. The company needs to build the site such that can handle the rapid influx of traffic while maintaining good performance but also wants to keep costs to a minimum. Which of the design patterns below should they use?",
    "options": [
      {
        "text": "Use CloudFront and an Elastic Load balancer in front of an auto-scaled set of web servers. The web servers will first call the Login With Amazon service to authenticate the user, then process the user's vote and store the result into a multi-AZ Relational Database Service instance.",
        "correct": false
      },
      {
        "text": "Use CloudFront and the static website hosting feature of S3 with the Javascript SDK to call the Login With Amazon service to authenticate the user. Use IAM Roles to gain permissions to a DynamoDB table to store the user's vote.",
        "correct": false
      },
      {
        "text": "Use CloudFront and an Elastic Load Balancer in front of an auto-scaled set of web servers. The web servers will first call the Login with Amazon service to authenticate the user. The web servers will process the user's vote and store the result into a DynamoDB table using IAM Roles for EC2 instances to gain permissions to the DynamoDB table.",
        "correct": false
      },
      {
        "text": "Use CloudFront and an Elastic Load Balancer in front of an auto-scaled set of web servers. The web servers will first call the Login with Amazon service to authenticate the user. The web servers will process the user's vote and store the result into an SQS queue using IAM Roles for EC2 Instances to gain permissions to the SQS queue. A set of application servers will then retrieve the items from the queue and store the result into a DynamoDB table.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are designing a photo sharing mobile app. The application will store all pictures in a single Amazon S3 bucket. Users will upload pictures from their mobile device directly to Amazon S3 and will be able to view and download their own pictures directly from Amazon S3. You want to configure security to handle potentially millions of users in the most secure manner possible. What should your server-side application do when a new user registers on the photo sharing mobile application?",
    "options": [
      {
        "text": "Create an IAM user. Update the bucket policy with appropriate permissions for the IAM user. Generate an access key and secret key for the IAM user, store them in the mobile app and use these credentials to access Amazon S3.",
        "correct": false
      },
      {
        "text": "Create an IAM user. Assign appropriate permissions to the IAM user. Generate an access key and secret key for the IAM user, store them in the mobile app and use these credentials to access Amazon S3.",
        "correct": false
      },
      {
        "text": "Create a set of long-term credentials using AWS Security Token Service with appropriate permissions. Store these credentials in the mobile app and use them to access Amazon S3.",
        "correct": false
      },
      {
        "text": "Record the user's information in Amazon RDS and create a role in IAM with appropriate permissions. When the user uses their mobile app, create temporary credentials using the AWS Security Token Service `AssumeRole` function. Store these credentials in the mobile app's memory and use them to access Amazon S3. Generate new credentials the next time the user runs the mobile app.",
        "correct": true
      },
      {
        "text": "Record the user's information in Amazon DynamoDB. When the user uses their mobile app, create temporary credentials using AWS Security Token Service with appropriate permissions. Store these credentials in the mobile app's memory and use them to access Amazon S3. Generate new credentials the next time the user runs the mobile app.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Is there a limit to how many groups a user can be in?",
    "options": [
      {
        "text": "Yes for all users.",
        "correct": true
      },
      {
        "text": "Yes for all users except root.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "Yes unless special permission granted.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Which is the default region in AWS?",
    "options": [
      {
        "text": "eu-west-1.",
        "correct": false
      },
      {
        "text": "us-east-1.",
        "correct": true
      },
      {
        "text": "us-east-2.",
        "correct": false
      },
      {
        "text": "ap-southeast-1.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Your company hosts a social media site supporting users in multiple countries. You have been asked to provide a highly available design for the application that leverages multiple regions for the most recently accessed content and latency sensitive portions of the web site. The most latency sensitive component of the application involves reading user preferences to support web site personalization and ad selection. In addition to running your application in multiple regions, which option will support this application's requirements?",
    "options": [
      {
        "text": "Serve user content from S3. CloudFront and use Route 53 latency-based routing between ELBs in each region. Retrieve user preferences from a local DynamoDB table in each region and leverage SQS to capture changes to user preferences with SQS workers for propagating updates to each table.",
        "correct": true
      },
      {
        "text": "Use the S3 Copy API to copy recently accessed content to multiple regions and serve user content from S3. CloudFront with dynamic content and an ELB in each region. Retrieve user preferences from an ElastiCache cluster in each region and leverage SNS notifications to propagate user preference changes to a worker node in each region.",
        "correct": false
      },
      {
        "text": "Use the S3 Copy API to copy recently accessed content to multiple regions and serve user content from S3 CloudFront and Route 53 latency-based routing Between ELBs in each region. Retrieve user preferences from a DynamoDB table and leverage SQS to capture changes to user preferences with SQS workers for propagating DynamoDB updates.",
        "correct": false
      },
      {
        "text": "Serve user content from S3. CloudFront with dynamic content, and an ELB in each region. Retrieve user preferences from an ElastiCache cluster in each region and leverage Simple Workflow (SWF) to manage the propagation of user preferences from a centralized DB to each ElastiCache cluster.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A [...] is a document that provides a formal statement of one or more permissions.",
    "options": [
      {
        "text": "policy.",
        "correct": true
      },
      {
        "text": "permission.",
        "correct": false
      },
      {
        "text": "role.",
        "correct": false
      },
      {
        "text": "resource.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company wants to implement their website in a virtual private cloud (VPC). The web tier will use an Auto Scaling group across multiple Availability Zones (AZs). The database will use Multi-AZ RDS MySQL and should not be publicly accessible. What is the minimum number of subnets that need to be configured in the VPC?",
    "options": [
      {
        "text": "1.",
        "correct": false
      },
      {
        "text": "2.",
        "correct": false
      },
      {
        "text": "3.",
        "correct": false
      },
      {
        "text": "4.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Is there a limit to the number of groups you can have?",
    "options": [
      {
        "text": "Yes for all users except root.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "Yes unless special permission granted.",
        "correct": false
      },
      {
        "text": "Yes for all users.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "True or False: Automated backups are enabled by default for a new DB Instance",
    "options": [
      {
        "text": "True.",
        "correct": true
      },
      {
        "text": "False.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What is one key difference between an Amazon EBS-backed and an instance-store backed instance?",
    "options": [
      {
        "text": "Amazon EBS-backed instances can be stopped and restarted.",
        "correct": true
      },
      {
        "text": "Instance-store backed instances can be stopped and restarted.",
        "correct": false
      },
      {
        "text": "Auto scaling requires using Amazon EBS-backed instances.",
        "correct": false
      },
      {
        "text": "Virtual Private Cloud requires EBS backed instances.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A major customer has asked you to set up his AWS infrastructure so that it will be easy to recover in the case of a disaster of some sort. Which of the following statements is true of Amazon EC2 security groups?",
    "options": [
      {
        "text": "Create and maintain AMIs of key servers where fast recovery is required.",
        "correct": false
      },
      {
        "text": "Regularly run your servers, test them, and apply any software updates and configuration changes.",
        "correct": false
      },
      {
        "text": "Ensure that you have all supporting custom software packages available in AWS.",
        "correct": false
      },
      {
        "text": "All items listed here are important when thinking about disaster recovery.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Select a true statement about Amazon EC2 Security Groups (EC2-Classic).",
    "options": [
      {
        "text": "After you launch an instance in EC2-Classic, you can't change its security groups.",
        "correct": true
      },
      {
        "text": "After you launch an instance in EC2-Classic, you can change its security groups only once.",
        "correct": false
      },
      {
        "text": "After you launch an instance in EC2-Classic, you can only add rules to a security group.",
        "correct": false
      },
      {
        "text": "After you launch an instance in EC2-Classic, you cannot add or remove rules from a security group.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "To view information about an Amazon EBS volume, open the Amazon EC2 console at <https://console.aws.amazon.com/ec2/>, click in the Navigation panel.",
    "options": [
      {
        "text": "EBS.",
        "correct": false
      },
      {
        "text": "Describe.",
        "correct": false
      },
      {
        "text": "Details.",
        "correct": false
      },
      {
        "text": "Volumes.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "True or False: Provisioned IOPS Costs - you are charged for the IOPS and storage whether or not you use them in a given month.",
    "options": [
      {
        "text": "True.",
        "correct": true
      },
      {
        "text": "False.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "You have an EC2 Security Group with several running EC2 instances. You change the Security Group rules to allow inbound traffic on a new port and protocol, and launch several new instances in the same Security Group. The new rules apply:",
    "options": [
      {
        "text": "Immediately to all instances in the security group.",
        "correct": true
      },
      {
        "text": "Immediately to the new instances only.",
        "correct": false
      },
      {
        "text": "Immediately to the new instances, but old instances must be stopped and restarted before the new rules apply.",
        "correct": false
      },
      {
        "text": "To all instances, but it may take several minutes for old instances to see the changes.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "An edge location refers to which Amazon Web Service?",
    "options": [
      {
        "text": "An edge location is referred to the network configured within a Zone or Region.",
        "correct": false
      },
      {
        "text": "An edge location is an AWS Region.",
        "correct": false
      },
      {
        "text": "An edge location is the location of the data center used for Amazon CloudFront.",
        "correct": true
      },
      {
        "text": "An edge location is a Zone within an AWS Region.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "If I want to run a database in an Amazon instance, which is the most recommended Amazon storage option?",
    "options": [
      {
        "text": "Amazon Instance Storage.",
        "correct": false
      },
      {
        "text": "Amazon EBS.",
        "correct": true
      },
      {
        "text": "You can't run a database inside an Amazon instance.",
        "correct": false
      },
      {
        "text": "Amazon S3.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A customer is leveraging Amazon Simple Storage Service in eu-west-1 to store static content for a web-based property. The customer is storing objects using the Standard Storage class. Where are the customers objects replicated?",
    "options": [
      {
        "text": "A single facility in eu-west-1 and a single facility in eu-central-1.",
        "correct": false
      },
      {
        "text": "A single facility in eu-west-1 and a single facility in us-east-1.",
        "correct": false
      },
      {
        "text": "Multiple facilities in eu-west-1.",
        "correct": true
      },
      {
        "text": "A single facility in eu-west-1.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have set up an S3 bucket with a number of images in it and you have decided that you want anybody to be able to access these images, even anonymous users. To accomplish this you create a bucket policy. You will need to use an Amazon S3 bucket policy that specifies a [...] in the principal element, which means anyone can access the bucket.",
    "options": [
      {
        "text": "hash tag (#).",
        "correct": false
      },
      {
        "text": "anonymous user.",
        "correct": false
      },
      {
        "text": "wildcard (*).",
        "correct": true
      },
      {
        "text": "S3 user.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You try to connect via SSH to a newly created Amazon EC2 instance and get one of the following error messages: 'Network error: Connection timed out' or 'Error connecting to [instance], reason: -> Connection timed out: connect,' You have confirmed that the network and security group rules are configured correctly and the instance is passing status checks. What steps should you take to identify the source of the behavior? (Choose 2 answers)",
    "options": [
      {
        "text": "Verify that the private key file corresponds to the Amazon EC2 key pair assigned at launch.",
        "correct": true
      },
      {
        "text": "Verify that your IAM user policy has permission to launch Amazon EC2 instances.",
        "correct": false
      },
      {
        "text": "Verify that you are connecting with the appropriate user name for your AMI.",
        "correct": true
      },
      {
        "text": "Verify that the Amazon EC2 Instance was launched with the proper IAM role.",
        "correct": false
      },
      {
        "text": "Verify that your federation trust to AWS has been established.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "An Auto-Scaling group spans 3 AZs and currently has 4 running EC2 instances. When Auto Scaling needs to terminate an EC2 instance by default, AutoScaling will: (Choose 2 answers)",
    "options": [
      {
        "text": "Allow at least five minutes for Windows/Linux shutdown scripts to complete, before terminating the instance.",
        "correct": false
      },
      {
        "text": "Terminate the instance with the least active network connections. If multiple instances meet this criterion, one will be randomly selected.",
        "correct": false
      },
      {
        "text": "Send an SNS notification, if configured to do so.",
        "correct": true
      },
      {
        "text": "Terminate an instance in the AZ which currently has 2 running EC2 instances.",
        "correct": true
      },
      {
        "text": "Randomly select one of the 3 AZs, and then terminate an instance in that A.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A photo-sharing service stores pictures in Amazon Simple Storage Service (S3) and allows application sign-in using an OpenID Connect-compatible identity provider. Which AWS Security Token Service approach to temporary access should you use for the Amazon S3 operations?",
    "options": [
      {
        "text": "SAML-based Identity Federation.",
        "correct": false
      },
      {
        "text": "Cross-Account Access.",
        "correct": false
      },
      {
        "text": "AWS Identity and Access Management roles.",
        "correct": false
      },
      {
        "text": "Web Identity Federation.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What is the maximum key length of a tag?",
    "options": [
      {
        "text": "512 Unicode characters.",
        "correct": false
      },
      {
        "text": "64 Unicode characters.",
        "correct": false
      },
      {
        "text": "256 Unicode characters.",
        "correct": false
      },
      {
        "text": "128 Unicode characters.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Does Amazon RDS allow direct host access via Telnet, Secure Shell (SSH), or Windows Remote Desktop Connection?",
    "options": [
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A user wants to achieve High Availability with PostgreSQL DB. Which of the below mentioned functionalities helps achieve HA?",
    "options": [
      {
        "text": "Multi-AZ.",
        "correct": true
      },
      {
        "text": "Read Replica.",
        "correct": false
      },
      {
        "text": "Multi region.",
        "correct": false
      },
      {
        "text": "PostgreSQL does not support HA.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Are penetration tests allowed as long as they are limited to the customer's instances?",
    "options": [
      {
        "text": "Yes, they are allowed but only for selected regions.",
        "correct": false
      },
      {
        "text": "No, they are never allowed.",
        "correct": false
      },
      {
        "text": "Yes, they are allowed without any permission.",
        "correct": false
      },
      {
        "text": "Yes, they are allowed but only with approval.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "You are building a system to distribute confidential documents to employees. Using CloudFront, what method could be used to serve content that is stored in S3, but not publically accessible from S3 directly?",
    "options": [
      {
        "text": "Add the CloudFront account security group 'amazon-cf/amazon-cf-sg' to the appropriate S3 bucket policy.",
        "correct": false
      },
      {
        "text": "Create a S3 bucket policy that lists the CloudFront distribution ID as the Principal and the target bucket as the Amazon Resource Name (ARN).",
        "correct": false
      },
      {
        "text": "Create an Identity and Access Management (IAM) User for CloudFront and grant access to the objects in your S3 bucket to that IAM User.",
        "correct": false
      },
      {
        "text": "Create an Origin Access Identity (OAI) for CloudFront and grant access to the objects in your S3 bucket to that OA.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You require the ability to analyze a large amount of data, which is stored on Amazon S3 using Amazon Elastic MapReduce. You are using the cc2 8x large Instance type, whose CPUs are mostly idle during processing. Which of the below would be the most cost efficient way to reduce the runtime of the job?",
    "options": [
      {
        "text": "Create more smaller flies on Amazon S3.",
        "correct": false
      },
      {
        "text": "Add additional cc2 8x large instances by introducing a task group.",
        "correct": false
      },
      {
        "text": "Use smaller instances that have higher aggregate 1/0 performance.",
        "correct": true
      },
      {
        "text": "Create fewer, larger fi les on Amazon S3.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "What is the name of licensing model in which I can use your existing Oracle Database licenses to run Oracle deployments on Amazon RDS?",
    "options": [
      {
        "text": "Bring Your Own License.",
        "correct": true
      },
      {
        "text": "Role Bases License.",
        "correct": false
      },
      {
        "text": "Enterprise License.",
        "correct": false
      },
      {
        "text": "License Included.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which of the following statements are true about Amazon Route 53 resource records? (Choose 2 answers)",
    "options": [
      {
        "text": "An Alias record can map one DNS name to another Amazon Route 53 DNS name.",
        "correct": true
      },
      {
        "text": "A CNAME record can be created for your zone apex.",
        "correct": false
      },
      {
        "text": "An Amazon Route 53 CNAME record can point to any DNS record hosted anywhere.",
        "correct": true
      },
      {
        "text": "TTL can be set for an Alias record in Amazon Route 53.",
        "correct": false
      },
      {
        "text": "An Amazon Route 53 Alias record can point to any DNS record hosted anywhere.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Do you need to shutdown your EC2 instance when you create a snapshot of EBS volumes that serve as root devices?",
    "options": [
      {
        "text": "No, you only need to shutdown an instance before deleting it.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No, the snapshot would turn off your instance automatically.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Can I initiate a 'forced failover' for my Oracle Multi-AZ DB Instance deployment?",
    "options": [
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "Only in certain regions.",
        "correct": false
      },
      {
        "text": "Only in VPC.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Amazon RDS provides high availability and failover support for DB instances using [...].",
    "options": [
      {
        "text": "customized deployments.",
        "correct": false
      },
      {
        "text": "AppStream customizations.",
        "correct": false
      },
      {
        "text": "log events.",
        "correct": false
      },
      {
        "text": "Multi-AZ deployments.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "True or False: Amazon EC2 has no Amazon Resource Names (ARNs) because you can't specify a particular Amazon EC2 resource in an IAM policy.",
    "options": [
      {
        "text": "True.",
        "correct": true
      },
      {
        "text": "False.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A major client who has been spending a lot of money on his internet service provider asks you to set up an AWS Direct Connection to try and save him some money. You know he needs high-speed connectivity. Which connection port speeds are available on AWS Direct Connect?",
    "options": [
      {
        "text": "500Mbps and 1Gbps.",
        "correct": false
      },
      {
        "text": "1Gbps and 10Gbps.",
        "correct": true
      },
      {
        "text": "100Mbps and 1Gbps.",
        "correct": false
      },
      {
        "text": "1Gbps.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "What will be the state of the alarm at the end of 90 minutes, if the CPU utilization is constant at 80%?",
    "options": [
      {
        "text": "ALERT.",
        "correct": false
      },
      {
        "text": "ALARM.",
        "correct": true
      },
      {
        "text": "OK.",
        "correct": false
      },
      {
        "text": "INSUFFICIENT_DATA.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A 3-tier e-commerce web application is current deployed on-premises and will be migrated to AWS for greater scalability and elasticity The web server currently shares read-only data using a network distributed file system The app server tier uses a clustering mechanism for discovery and shared session state that depends on I P multicast The database tier uses shared-storage clustering to provide database fail over capability, and uses several read slaves for scaling Data on all servers and the distributed file system directory is backed up weekly to off-site tapes. Which AWS storage and database architecture meets the requirements of the application?",
    "options": [
      {
        "text": "Web servers: store read-only data in S3, and copy from S3 to root volume at boot time. App servers: share state using a combination of DynamoDB and IP unicast. Database: use RDS with multi-AZdeployment and one or more read replicas. Backup: web servers, app servers, and database backed up weekly to Glacier using snapshots.",
        "correct": false
      },
      {
        "text": "Web servers: store read-only data in an EC2 NFS server, mount to each web server at boot time. App servers: share state using a combination of DynamoDB and IP multicast. Database: use RDS with multi-AZ deployment and one or more Read Replicas. Backup: web and app servers backed up weekly via AMIs, database backed up via DB snapshots.",
        "correct": false
      },
      {
        "text": "Web servers: store read-only data in S3, and copy from S3 to root volume at boot time. App servers: share state using a combination of DynamoDB and IP unicast. Database: use RDS with multi-AZ deployment and one or more Read Replicas. Backup: web and app servers backed up weekly via AMIs, database backed up via DB snapshots.",
        "correct": true
      },
      {
        "text": "Web servers: store read-only data in S3, and copy from S3 to root volume at boot time. App servers: share state using a combination of DynamoDB and IP unicast. Database: use RDS with multi-AZdeployment. Backup: web and app servers backed up weekly via AMIs, database backed up via DB snapshots.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What are the four levels of AWS Premium Support?",
    "options": [
      {
        "text": "Basic, Developer, Business, Enterprise.",
        "correct": true
      },
      {
        "text": "Basic, Startup, Business, Enterprise.",
        "correct": false
      },
      {
        "text": "Free, Bronze, Silver, Gold.",
        "correct": false
      },
      {
        "text": "All support is free.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What is the default maximum number of Access Keys per user?",
    "options": [
      {
        "text": "10.",
        "correct": false
      },
      {
        "text": "15.",
        "correct": false
      },
      {
        "text": "2.",
        "correct": true
      },
      {
        "text": "20.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "In the most recent company meeting, your CEO focused on the fact that everyone in the organization needs to make sure that all of the infrastructure that is built is truly scalable. Which of the following statements is incorrect in reference to scalable architecture?",
    "options": [
      {
        "text": "A scalable service is capable of handling heterogeneity.",
        "correct": false
      },
      {
        "text": "A scalable service is resilient.",
        "correct": false
      },
      {
        "text": "A scalable architecture won't be cost effective as it grows.",
        "correct": true
      },
      {
        "text": "Increasing resources results in a proportional increase in performance.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What does Amazon S3 stand for?",
    "options": [
      {
        "text": "Simple Storage Solution.",
        "correct": false
      },
      {
        "text": "Storage Storage Storage (triple redundancy Storage).",
        "correct": false
      },
      {
        "text": "Storage Server Solution.",
        "correct": false
      },
      {
        "text": "Simple Storage Service.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A company needs to monitor the read and write IOPs metrics for their AWS MySQL RDS instance and send real-time alerts to their operations team. Which AWS services can accomplish this? (Choose 2 answers)",
    "options": [
      {
        "text": "Amazon Simple Email Service.",
        "correct": false
      },
      {
        "text": "Amazon CloudWatch.",
        "correct": true
      },
      {
        "text": "Amazon Simple Queue Service.",
        "correct": false
      },
      {
        "text": "Amazon Route 53.",
        "correct": false
      },
      {
        "text": "Amazon Simple Notification Service.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A user has configured ELB with two EBS backed EC2 instances. The user is trying to understand the DNS access and IP support for ELB. Which of the below mentioned statements may not help the user understand the IP mechanism supported by ELB?",
    "options": [
      {
        "text": "The client can connect over IPV4 or IPV6 using Dualstack.",
        "correct": false
      },
      {
        "text": "Communication between the load balancer and back-end instances is always through IPV4.",
        "correct": false
      },
      {
        "text": "ELB DNS supports both IPV4 and IPV6.",
        "correct": false
      },
      {
        "text": "The ELB supports either IPV4 or IPV6 but not both.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What is Oracle SQL Developer?",
    "options": [
      {
        "text": "An AWS developer who is an expert in Amazon RDS using both the Oracle and SQL Server DB engines.",
        "correct": false
      },
      {
        "text": "A graphical Java tool distributed without cost by Oracle.",
        "correct": true
      },
      {
        "text": "It is a variant of the SQL Server Management Studio designed by Microsoft to support Oracle DBMS functionalities.",
        "correct": false
      },
      {
        "text": "A different DBMS released by Microsoft free of cost.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You can use [...] to help secure the instances in your VPC.",
    "options": [
      {
        "text": "security groups and multi-factor authentication.",
        "correct": false
      },
      {
        "text": "security groups and 2-Factor authentication.",
        "correct": false
      },
      {
        "text": "security groups and biometric authentication.",
        "correct": false
      },
      {
        "text": "security groups and network ACLs.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What is the type of monitoring data (for Amazon EBS volumes) which is available automatically in 5- minute periods at no charge called?",
    "options": [
      {
        "text": "Basic.",
        "correct": true
      },
      {
        "text": "Primary.",
        "correct": false
      },
      {
        "text": "Detailed.",
        "correct": false
      },
      {
        "text": "Local.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A user comes to you and wants access to Amazon CloudWatch but only wants to monitor a specific LoadBalancer. Is it possible to give him access to a specific set of instances or a specific LoadBalancer?",
    "options": [
      {
        "text": "No because you can't use IAM to control access to CloudWatch data for specific resources.",
        "correct": true
      },
      {
        "text": "Yes. You can use IAM to control access to CloudWatch data for specific resources.",
        "correct": false
      },
      {
        "text": "No because you need to be Sysadmin to access CloudWatch data.",
        "correct": false
      },
      {
        "text": "Yes. Any user can see all CloudWatch data and needs no access rights.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which Amazon Elastic Compute Cloud feature can you query from within the instance to access instance properties?",
    "options": [
      {
        "text": "Instance user data.",
        "correct": false
      },
      {
        "text": "Resource tags.",
        "correct": false
      },
      {
        "text": "Instance metadata.",
        "correct": true
      },
      {
        "text": "Amazon Machine Image.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Making your snapshot public shares all snapshot data with everyone. Can the snapshots with AWS Market place product codes be made public?",
    "options": [
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which service enables AWS customers to manage users and permissions in AWS?",
    "options": [
      {
        "text": "AWS Access Control Service (ACS).",
        "correct": false
      },
      {
        "text": "AWS Identity and Access Management (IAM).",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have launched an EC2 instance with four (4) 500 GB EBS Provisioned IOPS volumes attached. The EC2 instance is EBS-Optimized and supports 500 Mbps throughput between EC2 and EBS. The four EBS volumes are configured as a single RAID 0 device, and each Provisioned IOPS volume is provisioned with 4,000IOPS (4,000 16KB reads or writes), for a total of 16,000 random IOPS on the instance. The EC2 instance initially delivers the expected 16,000 IOPS random read and write performance. Sometime later, in order to increase the total random I/O performance of the instance, you add an additional two 500 GB EBS Provisioned IOPS volumes to the RAID. Each volume is provisioned to 4,000 IOPs like the original four, for a total of 24,000 IOPS on the EC2 instance. Monitoring shows that the EC2 instance CPU utilization increased from 50% to 70%, but the total random IOPS measured at the instance level does not increase at all. What is the problem and a valid solution?",
    "options": [
      {
        "text": "Larger storage volumes support higher Provisioned IOPS rates; increase the provisioned volume storage of each of the 6 EBS volumes to 1TB.",
        "correct": false
      },
      {
        "text": "The EBS-Optimized throughput limits the total IOPS that can be utilized; use an EBS Optimized instance that provides larger throughput. Mo",
        "correct": true
      },
      {
        "text": "Small block sizes cause performance degradation, limiting the I/O throughput; configure the instance device driver and filesystem to use 64KB blocks to increase throughput.",
        "correct": false
      },
      {
        "text": "The standard EBS Instance root volume limits the total IOPS rate; change the instance root volume to also be a 500GB 4,000 Provisioned IOPS volume.",
        "correct": false
      },
      {
        "text": "RAID 0 only scales linearly to about 4 devices; use RAID 0 with 4 EBS Provisioned IOPS volumes, but increase each Provisioned IOPS EBS volume to 6,000 IOPS.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A user has configured a website and launched it using the Apache web server on port 80. The user is using ELB with the EC2 instances for Load Balancing. What should the user do to ensure that the EC2 instances accept requests only from ELB?",
    "options": [
      {
        "text": "Configure the security group of EC2, which allows access to the ELB source security group.",
        "correct": true
      },
      {
        "text": "Configure the EC2 instance so that it only listens on the ELB port.",
        "correct": false
      },
      {
        "text": "Open the port for an ELB static IP in the EC2 security group.",
        "correct": false
      },
      {
        "text": "Configure the security group of EC2, which allows access only to the ELB listener.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You're trying to delete an SSL certificate from the IAM certificate store, and you're getting the message 'Certificate: <certificate< span=''>-id> is being used by CloudFront.' Which of the following statements is probably the reason why you are getting this error?",
    "options": [
      {
        "text": "Before you can delete an SSL certificate, you need to either rotate SSL certificates or revert from using a custom SSL certificate to using the default CloudFront certificate.",
        "correct": true
      },
      {
        "text": "You can't delete SSL certificates. You need to request it from AWS.",
        "correct": false
      },
      {
        "text": "Before you can delete an SSL certificate, you need to set up the appropriate access level in IAM. Before you can delete an SSL certificate you need to set up https on your server.",
        "correct": false
      },
      {
        "text": "Before you can delete an SSL certificate you need to set up https on your server.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A government client needs you to set up secure cryptographic key storage for some of their extremely confidential data. You decide that the AWS CloudHSM is the best service for this. However, there seem to be a few pre-requisites before this can happen, one of those being a security group that has certain ports open. Which of the following is correct in regards to those security groups?",
    "options": [
      {
        "text": "A security group that has port 22 (for SSH) or port 3389 (for RDP) open to your network.",
        "correct": true
      },
      {
        "text": "A security group that has no ports open to your network.",
        "correct": false
      },
      {
        "text": "A security group that has only port 3389 (for RDP) open to your network.",
        "correct": false
      },
      {
        "text": "A security group that has only port 22 (for SSH) open to your network.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A web company is looking to implement an intrusion detection and prevention system into their deployed VPC. This platform should have the ability to scale to thousands of instances running inside of the VPC. How should they architect their solution to achieve these goals?",
    "options": [
      {
        "text": "Configure an instance with monitoring software and the elastic network interface (ENI) set to promiscuous mode packet sniffing to see an traffic across the VPC. Configure servers running in the VPC using the host-based 'route' commands to send all traffic through the platform to a scalable virtualized IDS/IP.",
        "correct": false
      },
      {
        "text": "Create a second VPC and route all traffic from the primary application VPC through the second VPC where the scalable virtualized IDS/IPS platform resides.",
        "correct": false
      },
      {
        "text": "Configure servers running in the VPC using the host-based 'route' commands to send all traffic through the platform to a scalable virtualized IDS/IP.",
        "correct": true
      },
      {
        "text": "Configure each host with an agent that collects all network traffic and sends that traffic to the IDS/IPS platform for inspection.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "You run an ad-supported photo sharing website using Amazon S3 to serve photos to visitors of your site. At some point you find out that other sites have been linking to the photos on your site, causing loss to your business. What is an effective method to mitigate this?",
    "options": [
      {
        "text": "Remove public read access and use signed URLs with expiry dates.",
        "correct": true
      },
      {
        "text": "Use CloudFront distributions for static content.",
        "correct": false
      },
      {
        "text": "Block the IPs of the offending websites in Security Groups.",
        "correct": false
      },
      {
        "text": "Store photos on an EBS volume of the web server.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Which of the following is not a true statement relating to the performance of your EBS volumes?",
    "options": [
      {
        "text": "Frequent snapshots provide a higher level of data durability and they will not degrade the performance of your application while the snapshot is in progress.",
        "correct": true
      },
      {
        "text": "General Purpose (SSD) and Provisioned IOPS (SSD) volumes have a throughput limit of 128 MB/s per volume.",
        "correct": false
      },
      {
        "text": "There is a relationship between the maximum performance of your EBS volumes, the amount of I/O you are driving to them, and the amount of time it takes for each transaction to complete.",
        "correct": false
      },
      {
        "text": "There is a 5 to 50 percent reduction in IOPS when you first access each block of data on a newly created or restored EBS volume.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Changes to the backup window take effect [...].",
    "options": [
      {
        "text": "from the next billing cycle.",
        "correct": false
      },
      {
        "text": "after 30 minutes.",
        "correct": false
      },
      {
        "text": "immediately.",
        "correct": true
      },
      {
        "text": "after 24 hours.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Location of Instances are [...].",
    "options": [
      {
        "text": "regional.",
        "correct": false
      },
      {
        "text": "based on Availability Zone.",
        "correct": true
      },
      {
        "text": "global.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You log in to IAM on your AWS console and notice the following message. 'Delete your root access keys.' Why do you think IAM is requesting this?",
    "options": [
      {
        "text": "Because the root access keys will expire as soon as you log out.",
        "correct": false
      },
      {
        "text": "Because the root access keys expire after 1 week.",
        "correct": false
      },
      {
        "text": "Because the root access keys are the same for all users.",
        "correct": false
      },
      {
        "text": "Because they provide unrestricted access to your AWS resources.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What is the minimum charge for the data transferred between Amazon RDS and Amazon EC2 Instances in the same Availability Zone?",
    "options": [
      {
        "text": "USD 0.10 per GB.",
        "correct": false
      },
      {
        "text": "No charge. It is free.",
        "correct": true
      },
      {
        "text": "USD 0.02 per GB",
        "correct": false
      },
      {
        "text": "USD 0.01 per GB.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "In DynamoDB, could you use IAM to grant access to Amazon DynamoDB resources and API actions?",
    "options": [
      {
        "text": "In DynamoDB there is no need to grant access.",
        "correct": false
      },
      {
        "text": "Depended to the type of access.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "The common use cases for DynamoDB Fine-Grained Access Control (FGAC) are cases in which the end user wants [...].",
    "options": [
      {
        "text": "to change the hash keys of the table directly.",
        "correct": false
      },
      {
        "text": "to check if an IAM policy requires the hash keys of the tables directly.",
        "correct": false
      },
      {
        "text": "to read or modify any code commit key of the table directly, without a middle-tier service.",
        "correct": false
      },
      {
        "text": "to read or modify the table directly, without a middle-tier service.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What are the initial settings of an user created security group?",
    "options": [
      {
        "text": "Allow all inbound traffic and Allow no outbound traffic.",
        "correct": false
      },
      {
        "text": "Al low no inbound traffic and Al low no outbound traffic.",
        "correct": false
      },
      {
        "text": "Al low no inbound traffic and Al low all outbound traffic.",
        "correct": true
      },
      {
        "text": "Allow all inbound traffic and Allow all outbound traffic.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which one of the following answers is not a possible state of Amazon CloudWatch Alarm?",
    "options": [
      {
        "text": "INSUFFICIENT_DATA.",
        "correct": false
      },
      {
        "text": "ALARM.",
        "correct": false
      },
      {
        "text": "OK.",
        "correct": false
      },
      {
        "text": "STATUS_CHECK_FAILED.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "[...] let you categorize your EC2 resources in different ways, for example, by purpose, owner, or environment.",
    "options": [
      {
        "text": "wildcards.",
        "correct": false
      },
      {
        "text": "pointers.",
        "correct": false
      },
      {
        "text": "tags.",
        "correct": true
      },
      {
        "text": "special filters.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the below mentioned options is not available when an instance is launched by Auto Scaling with EC2 Classic?",
    "options": [
      {
        "text": "Public IP.",
        "correct": false
      },
      {
        "text": "Elastic IP.",
        "correct": true
      },
      {
        "text": "Private DNS.",
        "correct": false
      },
      {
        "text": "Private IP.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have a lot of data stored in the AWS Storage Gateway and your manager has come to you asking about how the billing is calculated, specifically the Virtual Tape Shelf usage. What would be a correct response to this?",
    "options": [
      {
        "text": "You are billed for the virtual tape data you store in Amazon Glacier and are billed for the size of the virtual tape.",
        "correct": false
      },
      {
        "text": "You are billed for the virtual tape data you store in Amazon Glacier and billed for the portion of virtual tape capacity that you use, not for the size of the virtual tape.",
        "correct": true
      },
      {
        "text": "You are billed for the virtual tape data you store in Amazon S3 and billed for the portion of virtual tape capacity that you use, not for the size of the virtual tape.",
        "correct": false
      },
      {
        "text": "You are billed for the virtual tape data you store in Amazon S3 and are billed for the size of the virtual tape.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "True or False: The new DB Instance that is created when you promote a Read Replica retains the backup window period.",
    "options": [
      {
        "text": "True.",
        "correct": true
      },
      {
        "text": "False.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "[...] is a fast, flexible, fully managed push messaging service.",
    "options": [
      {
        "text": "Amazon SNS.",
        "correct": true
      },
      {
        "text": "Amazon SES.",
        "correct": false
      },
      {
        "text": "Amazon SQS.",
        "correct": false
      },
      {
        "text": "Amazon FPS.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are tasked with setting up a Linux bastion host for access to Amazon EC2 instances running in your VPC. Only clients connecting from the corporate external public IP address 72.34.51.100 should have SSH access to the host. Which option will meet the customer requirement?",
    "options": [
      {
        "text": "Security Group Inbound Rule: Protocol \u2013 TCP. Port Range \u2013 22, Source 72.34.51.100/32",
        "correct": true
      },
      {
        "text": "Port Range- 22, Source 72.34.51. 100/32.",
        "correct": false
      },
      {
        "text": "Security Group Inbound Rule: Protocol \u2013 UDP, Port Range- 22, Source 72.34.51.100/32.",
        "correct": false
      },
      {
        "text": "Network ACL Inbound Rule: Protocol \u2013 UDP, Port Range- 22, Source 72.34.51.100/32.",
        "correct": false
      },
      {
        "text": "Network ACL Inbound Rule: Protocol \u2013 TCP, Port Range-22, Source 72.34.51.100/0.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "How can you secure data at rest on an EBS volume?",
    "options": [
      {
        "text": "Attach the volume to an instance using EC2's SSL interface.",
        "correct": false
      },
      {
        "text": "Write the data randomly instead of sequentially.",
        "correct": false
      },
      {
        "text": "Encrypt the volume using the S3 server-side encryption service.",
        "correct": false
      },
      {
        "text": "Create an IAM policy that restricts read and write access to the volume.",
        "correct": false
      },
      {
        "text": "Use an encrypted file system on top of the EBS volume.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Is there a method in the IAM system to allow or deny access to a specific instance?",
    "options": [
      {
        "text": "Only for VPC based instances.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Using Amazon IAM, can I give permission based on organizational groups?",
    "options": [
      {
        "text": "Yes but only in certain cases.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which services allow the customer to retain full administrative privileges of the underlying EC2 instances? (Choose 2 answers)",
    "options": [
      {
        "text": "Amazon Relational Database Service.",
        "correct": false
      },
      {
        "text": "Amazon Elastic MapReduce.",
        "correct": true
      },
      {
        "text": "Amazon ElastiCache.",
        "correct": false
      },
      {
        "text": "Amazon DynamoDB.",
        "correct": false
      },
      {
        "text": "AWS Elastic Beanstalk.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "While launching an RDS DB instance, on which page I can select the Availability Zone?",
    "options": [
      {
        "text": "REVIEW.",
        "correct": false
      },
      {
        "text": "DB INSTANCE DETAILS.",
        "correct": false
      },
      {
        "text": "MANAGEMENT OPTIONS.",
        "correct": false
      },
      {
        "text": "ADDITIONAL CONFIGURATION.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are responsible for a legacy web application whose server environment is approaching end of life. You would like to migrate this application to AWS as quickly as possible, since the application environment currently has the following limitations. The VM's single 10GB VMDK is almost full. The virtual network interface still uses the 10Mbps driver, which leaves your 100Mbps WAN connection completely underutilized. It is currently running on a highly customized Windows VM within a VMware environment. You do not have the installation media. This is a mission critical application with an RTO (Recovery Time Objective) of 8 hours and RPO (Recovery Point Objective) of 1 hour. How could you best migrate this application to AWS while meeting your business continuity requirements?",
    "options": [
      {
        "text": "Use the EC2 VM Import Connector for vCenter to import the VM into EC2.",
        "correct": true
      },
      {
        "text": "Use Import/Export to import the VM as an EBS snapshot and attach to EC2.",
        "correct": false
      },
      {
        "text": "Use S3 to create a backup of the VM and restore the data into EC2.",
        "correct": false
      },
      {
        "text": "Use the ec2-bundle-instance API to Import an Image of the VM into EC2.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are setting up some EBS volumes for a customer who has requested a setup which includes a RAID (redundant array of inexpensive disks). AWS has some recommendations for RAID setups. Which RAID setup is not recommended for Amazon EBS?",
    "options": [
      {
        "text": "RAID 5 only.",
        "correct": false
      },
      {
        "text": "RAID 5 and RAID 6.",
        "correct": true
      },
      {
        "text": "RAID 1 only.",
        "correct": false
      },
      {
        "text": "RAID 1 and RAID 6.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Much of your company's data does not need to be accessed often, and can take several hours for retrieval time, so it's stored on Amazon Glacier. However someone within your organization has expressed concerns that his data is more sensitive than the other data, and is wondering whether the high level of encryption that he knows is on S3 is also used on the much cheaper Glacier service. Which of the following statements would be most applicable in regards to this concern?",
    "options": [
      {
        "text": "There is no encryption on Amazon Glacier, that's why it is cheaper.",
        "correct": false
      },
      {
        "text": "Amazon Glacier automatically encrypts the data using AES-128 a lesser encryption method than Amazon S3 but you can change it to AES-256 if you are willing to pay more.",
        "correct": false
      },
      {
        "text": "Amazon Glacier automatically encrypts the data using AES-256, the same as Amazon S3.",
        "correct": true
      },
      {
        "text": "Amazon Glacier automatically encrypts the data using AES-128 a lesser encryption method than Amazon S3.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Can I use Provisioned IOPS with VPC?",
    "options": [
      {
        "text": "Only Oracle based RDS.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "Only with MSSQL based RDS.",
        "correct": false
      },
      {
        "text": "Yes for all RDS instances.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "To ensure failover capabilities, consider using a [...] for incoming traffic on a network interface.",
    "options": [
      {
        "text": "primary public IP.",
        "correct": false
      },
      {
        "text": "secondary private IP.",
        "correct": true
      },
      {
        "text": "secondary public IP.",
        "correct": false
      },
      {
        "text": "add on secondary IP.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "By default, EBS volumes that are created and attached to an instance at launch are deleted when that instance is terminated. You can modify this behavior by changing the value of the flag [...] to false when you launch the instance.",
    "options": [
      {
        "text": "Delete On Termination.",
        "correct": true
      },
      {
        "text": "Remove On Deletion.",
        "correct": false
      },
      {
        "text": "Remove On Termination.",
        "correct": false
      },
      {
        "text": "Terminate On Deletion.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which AWS service helps this functionality?",
    "options": [
      {
        "text": "AWS Simple Queue Service.",
        "correct": true
      },
      {
        "text": "AWS Simple Notification Service.",
        "correct": false
      },
      {
        "text": "AWS Simple Workflow Service.",
        "correct": false
      },
      {
        "text": "AWS Simple Email Service.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the below statements would be an incorrect response to your customers enquiry?",
    "options": [
      {
        "text": "Amazon EMR customers can choose to send data to Amazon S3 using the HTTPS protocol for secure transmission.",
        "correct": false
      },
      {
        "text": "Amazon S3 provides authentication mechanisms to ensure that stored data is secured against unauthorized access.",
        "correct": false
      },
      {
        "text": "Every packet sent in the AWS network uses Internet Protocol Security (IPsec).",
        "correct": true
      },
      {
        "text": "Customers may encrypt the input data before they upload it to Amazon S3.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "The one-time payment for Reserved Instances is [...] refundable if the reservation is cancelled.",
    "options": [
      {
        "text": "always.",
        "correct": false
      },
      {
        "text": "in some circumstances.",
        "correct": false
      },
      {
        "text": "never.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Is it possible to get a history of all EC2 API calls made on your account for security analysis and operational troubleshooting purposes?",
    "options": [
      {
        "text": "Yes, by default, the history of your API calls is logged.",
        "correct": false
      },
      {
        "text": "Yes, you should turn on the CloudTrail in the AWS console.",
        "correct": true
      },
      {
        "text": "No, you can only get a history of VPC API calls.",
        "correct": false
      },
      {
        "text": "No, you cannot store history of EC2 API calls on Amazon.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "The Trusted Advisor service provides insight regarding which four categories of an AWS account?",
    "options": [
      {
        "text": "Security, fault tolerance, high availability, and connectivity.",
        "correct": false
      },
      {
        "text": "Security, access control, high availability, and performance.",
        "correct": false
      },
      {
        "text": "Performance, cost optimization, security, and fault tolerance.",
        "correct": true
      },
      {
        "text": "Performance, cost optimization, access control, and connectivity.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "An AWS customer runs a public blogging website. The site users upload two million blog entries a month. The average blog entry size is 200 KB. The access rate to blog entries drops to negligible 6 months after publication and users rarely access a blog entry 1 year after publication. Additionally, blog entries have a high update rate during the first 3 months following publication, this drops to no updates after 6 months. The customer wants to use CloudFront to improve his user's load times. Which of the following recommendations would you make to the customer?",
    "options": [
      {
        "text": "Duplicate entries into two different buckets and create two separate CloudFront distributions where S3 access is restricted only to CloudFront identity.",
        "correct": false
      },
      {
        "text": "Create a CloudFront distribution with 'US' Europe price class for US/ Europe users and a different CloudFront distribution with Al l Edge Locations' for the remaining users.",
        "correct": false
      },
      {
        "text": "Create a CloudFront distribution with S3 access restricted only to the CloudFront identity and partition the blog entry's location in S3 according to the month it was uploaded to be used withCloudFront behaviors.",
        "correct": true
      },
      {
        "text": "Create a CloudFronl distribution with Restrict Viewer Access Forward Query string set to true and minimum TTL of 0.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Your supervisor has asked you to build a simple file synchronization service for your department. He doesn't want to spend too much money and he wants to be notified of any changes to files by email. What do you think would be the best Amazon service to use for the email solution?",
    "options": [
      {
        "text": "Amazon SES.",
        "correct": true
      },
      {
        "text": "Amazon CloudSearch.",
        "correct": false
      },
      {
        "text": "Amazon SWF.",
        "correct": false
      },
      {
        "text": "Amazon AppStream.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "What are the Amazon EC2 API tools?",
    "options": [
      {
        "text": "They don't exist. The Amazon EC2 AMI tools, instead, are used to manage permissions.",
        "correct": false
      },
      {
        "text": "Command-line tools to the Amazon EC2 web service.",
        "correct": true
      },
      {
        "text": "They are a set of graphical tools to manage EC2 instances.",
        "correct": false
      },
      {
        "text": "They don't exist. The Amazon API tools are a client interface to Amazon Web Services.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Your customer wishes to deploy an enterprise application to AWS which will consist of several web servers, several application servers and a small (50GB) Oracle database information is stored, both in the database and the file systems of the various servers. The backup system must support database recovery whole server and whole disk restores, and individual file restores with a recovery time of no more than two hours. They have chosen to use RDS Oracle as the database. Which backup architecture will meet these requirements?",
    "options": [
      {
        "text": "Backup RDS using automated daily DB backups Backup the EC2 instances using AMIs and supplement with file-level backup to S3 using traditional enterprise backup software to provide file level restore.",
        "correct": true
      },
      {
        "text": "Backup RDS using a Multi-AZ Deployment Backup the EC2 instances using Amis, and supplement by copying file system data to S3 to provide file-level restore.",
        "correct": false
      },
      {
        "text": "Backup RDS using automated daily DB backups Backup the EC2 instances using EBS snapshots and supplement with file-level backups to Amazon Glacier using traditional enterprise backup software to provide file-level restore.",
        "correct": false
      },
      {
        "text": "Backup RDS database to S3 using Oracle RMAN Backup the EC2 instances using Amis, and supplement with EBS snapshots for individual volume restore.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are architecting a highly-scalable and reliable web application which will have a huge amount of content. You have decided to use Cloudfront as you know it will speed up distribution of your static and dynamic web content and know that Amazon CloudFront integrates with Amazon CloudWatch metrics so that you can monitor your web application. Because you live in Sydney you have chosen the the Asia Pacific (Sydney) region in the AWS console. However you have set up this up but no CloudFront metrics seem to be appearing in the CloudWatch console. What is the most likely reason from the possible choices below for this?",
    "options": [
      {
        "text": "Metrics for CloudWatch are available only when you choose the same region as the application you are monitoring.",
        "correct": false
      },
      {
        "text": "You need to pay for CloudWatch for it to become active.",
        "correct": false
      },
      {
        "text": "Metrics for CloudWatch are available only when you choose the US East (Virginia).",
        "correct": true
      },
      {
        "text": "Metrics for CloudWatch are not available for the Asia Pacific region as yet.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Is the SQL Server Audit feature supported in the Amazon RDS SQL Server engine?",
    "options": [
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What is the command line instruction for running the remote desktop client in Windows?",
    "options": [
      {
        "text": "desk.cpl.",
        "correct": false
      },
      {
        "text": "mstsc.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following cannot be used in Amazon EC2 to control who has access to specific Amazon EC2 instances?",
    "options": [
      {
        "text": "Security Groups.",
        "correct": false
      },
      {
        "text": "IAM System.",
        "correct": true
      },
      {
        "text": "SSH keys.",
        "correct": false
      },
      {
        "text": "Windows passwords.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What is the charge for the data transfer incurred in replicating data between your primary and standby?",
    "options": [
      {
        "text": "Same as the standard data transfer charge.",
        "correct": false
      },
      {
        "text": "Double the standard data transfer charge.",
        "correct": false
      },
      {
        "text": "No charge. It is free.",
        "correct": true
      },
      {
        "text": "Half of the standard data transfer charge.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have a load balancer configured for VPC, and all back-end Amazon EC2 instances are in service. However, your web browser times out when connecting to the load balancer's DNS name. Which options are probable causes of this behavior? (Choose 2 answers)",
    "options": [
      {
        "text": "The load balancer was not configured to use a public subnet with an Internet gateway configured.",
        "correct": true
      },
      {
        "text": "The Amazon EC2 instances do not have a dynamically allocated private IP address.",
        "correct": false
      },
      {
        "text": "The security groups or network ACLs are not properly configured for web traffic.",
        "correct": true
      },
      {
        "text": "The load balancer is not configured in a private subnet with a NAT instance.",
        "correct": false
      },
      {
        "text": "The VPC does not have a VGW configured.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Resources that are created in AWS are identified by a unique identifier called an",
    "options": [
      {
        "text": "Amazon Resource Number.",
        "correct": false
      },
      {
        "text": "Amazon Resource Nametag.",
        "correct": false
      },
      {
        "text": "Amazon Resource Name.",
        "correct": true
      },
      {
        "text": "Amazon Resource Namespace.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What are the two types of licensing options available for using Amazon RDS for Oracle?",
    "options": [
      {
        "text": "BYOL and Enterprise License.",
        "correct": false
      },
      {
        "text": "BYOL and License Included.",
        "correct": true
      },
      {
        "text": "Enterprise License and License Included.",
        "correct": false
      },
      {
        "text": "Role based License and License Included.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "In AWS, which security aspects are the customer's responsibility? (Choose 4 answers)",
    "options": [
      {
        "text": "Security Group and ACL (Access Control List) settings.",
        "correct": true
      },
      {
        "text": "Decommissioning storage devices.",
        "correct": false
      },
      {
        "text": "Patch management on the EC2 instance's operating system.",
        "correct": true
      },
      {
        "text": "Life-cycle management of IAM credentials.",
        "correct": true
      },
      {
        "text": "Controlling physical access to compute resources.",
        "correct": false
      },
      {
        "text": "Encryption of EBS (Elastic Block Storage) volumes.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have a web application running on six Amazon EC2 instances, consuming about 45% of resources on each instance. You are using auto-scaling to make sure that six instances are running at all times. The number of requests this application processes is consistent and does not experience spikes. The application is critical to your business and you want high availability at all times. You want the load to be distributed evenly between all instances. You also want to use the same Amazon Machine Image (AMI) for all instances. Which of the following architectural choices should you make?",
    "options": [
      {
        "text": "Deploy 6 EC2 instances in one Availability Zone and use Amazon Elastic Load Balancer.",
        "correct": false
      },
      {
        "text": "Deploy 3 EC2 instances in one region and 3 in another region and use Amazon Elastic Load Balancer.",
        "correct": false
      },
      {
        "text": "Deploy 3 EC2 instances in one Availability Zone and 3 in another Availability Zone and use Amazon Elastic Load Balancer.",
        "correct": true
      },
      {
        "text": "Deploy 2 EC2 instances in three regions and use Amazon Elastic Load Balancer.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "An ERP application is deployed across multiple AZs in a single region. In the event of failure, the Recovery Time Objective (RTO) must be less than 3 hours, and the Recovery Point Objective (RPO) must be 15 minutes. The customer realizes that data corruption occurred roughly 1.5 hours ago. What DR strategy could be used to achieve this RTO and RPO in the event of this kind of failure?",
    "options": [
      {
        "text": "Take hourly DB backups to S3, with transaction logs stored in S3 every 5 minutes.",
        "correct": true
      },
      {
        "text": "Use synchronous database master-slave replication between two Availability Zones.",
        "correct": false
      },
      {
        "text": "Take hourly DB backups to EC2 Instance store volumes with transaction logs stored in S3 every 5 minutes.",
        "correct": false
      },
      {
        "text": "Take 15 minute DB backups stored in Glacier with transaction logs stored in S3 every 5 minutes.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have been setting up an Amazon Virtual Private Cloud (Amazon VPC) for your company, including setting up subnets. Security is a concern, and you are not sure which is the best security practice for securing subnets in your VPC. Which statement below is correct in describing the protection of AWS resources in each subnet?",
    "options": [
      {
        "text": "You can use multiple layers of security, including security groups and network access control lists (ACL).",
        "correct": true
      },
      {
        "text": "You can only use access control lists (ACL).",
        "correct": false
      },
      {
        "text": "You don't need any security in subnets.",
        "correct": false
      },
      {
        "text": "You can use multiple layers of security, including security groups, network access control lists (ACL) and CloudHS.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Amazon EC2 provides a repository of public data sets that can be seamlessly integrated into AWS cloud-based applications. What is the monthly charge for using the public data sets?",
    "options": [
      {
        "text": "A 1 time charge of 10$ for all the datasets.",
        "correct": false
      },
      {
        "text": "1$ per dataset per month.",
        "correct": false
      },
      {
        "text": "10$ per month for all the datasets.",
        "correct": false
      },
      {
        "text": "There is no charge for using the public data sets.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "[...] embodies the 'share-nothing' architecture and essentially involves breaking a large database into several smaller databases. Common ways to split a database include: 1. Splitting tables that are not joined in the same query onto different hosts or 2. Duplicating a table across multiple hosts and then using a hashing algorithm to determine which host receives a given update.",
    "options": [
      {
        "text": "$harding.",
        "correct": true
      },
      {
        "text": "Fai lure recovery.",
        "correct": false
      },
      {
        "text": "Federation.",
        "correct": false
      },
      {
        "text": "DOL operations.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "After deploying a new website for a client on AWS, he asks if you can set it up so that if it fails it can be automatically redirected to a backup website that he has stored on a dedicated server elsewhere. You are wondering whether Amazon Route 53 can do this. Which statement below is correct in regards to Amazon Route 53?",
    "options": [
      {
        "text": "Amazon Route 53 can't help detect an outage. You need to use another service.",
        "correct": false
      },
      {
        "text": "Amazon Route 53 can help detect an outage of your website and redirect your end users to alternate locations.",
        "correct": true
      },
      {
        "text": "Amazon Route 53 can help detect an outage of your website but can't redirect your end users to alternate locations.",
        "correct": false
      },
      {
        "text": "Amazon Route 53 can't help detect an outage of your website, but can redirect your end users to alternate locations.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Your company plans to host a large donation website on Amazon Web Services (AWS). You anticipate a large and undetermined amount of traffic that will create many database writes. To be certain that you do not drop any writes to a database hosted on AWS. Which service should you use?",
    "options": [
      {
        "text": "Amazon RDS with provisioned IOPS up to the anticipated peak write throughput.",
        "correct": false
      },
      {
        "text": "Amazon Simple Queue Service (SOS) for capturing the writes and draining the queue to write to the database.",
        "correct": true
      },
      {
        "text": "Amazon ElastiCache to store the writes until the writes are committed to the database.",
        "correct": false
      },
      {
        "text": "Amazon DynamoDB with provisioned write throughput up to the anticipated peak write throughput.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have set up an Auto Scaling group. The cool down period for the Auto Scaling group is 7 minutes. The first instance is launched after 3 minutes, while the second instance is launched after 4 minutes. How many minutes after the first instance is launched will Auto Scaling accept another scaling activity request?",
    "options": [
      {
        "text": "11 minutes.",
        "correct": true
      },
      {
        "text": "7 minutes.",
        "correct": false
      },
      {
        "text": "10 minutes.",
        "correct": false
      },
      {
        "text": "14 minutes.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are migrating a legacy client-server application to AWS. The application responds to a specific DNS domain (e.g. <www.example.com>) and has a 2-tier architecture, with multiple application servers and a database server. Remote clients use TCP to connect to the application servers. The application servers need to know the IP address of the clients in order to function properly and are currently taking that information from the TCP socket. A Multi-AZ RDS MySQL instance will be used for the database. During the migration you can change the application code, but you have to file a change request. How would you implement the architecture on AWS in order to maximize scalability and high availability?",
    "options": [
      {
        "text": "File a change request to implement Alias Resource support in the application. Use Route 53 Alias Resource Record to distribute load on two application servers in different AZs.",
        "correct": false
      },
      {
        "text": "File a change request to implement Latency Based Routing support in the application. Use Route 53 with Latency Based Routing enabled to distribute load on two application servers in different AZs.",
        "correct": false
      },
      {
        "text": "File a change request to implement Cross-Zone support in the application. Use an ELB with a TCP Listener and Cross-Zone Load Balancing enabled, two application servers in different AZs.",
        "correct": false
      },
      {
        "text": "File a change request to implement Proxy Protocol support in the application. Use an ELB with a TCP Listener and Proxy Protocol enabled to distribute load on two application servers in different AZs.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Can I test my DB Instance against a new version before upgrading?",
    "options": [
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "Only in VPC.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Your system recently experienced down time during the troubleshooting process. You found that a new administrator mistakenly terminated several production EC2 instances. Which of the following strategies will help prevent a similar situation in the future? The administrator still must be able to: Launch, start stop, and terminate development resources. Launch and start production instances.",
    "options": [
      {
        "text": "Create an IAM user, which is not allowed to terminate instances by leveraging production EC2 termination protection.",
        "correct": false
      },
      {
        "text": "Leverage resource based tagging along with an IAM user, which can prevent specific users from terminating production EC2 resources.",
        "correct": true
      },
      {
        "text": "Leverage EC2 termination protection and multi-factor authentication, which together require users to authenticate before terminating EC2 instances.",
        "correct": false
      },
      {
        "text": "Create an IAM user and apply an IAM role which prevents users from terminating production EC2 instances.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have just set up a large site for a client which involved a huge database which you set up with Amazon RDS to run as a Multi-AZ deployment. You now start to worry about what will happen if the database instance fails. Which statement best describes how this database will function if there is a database failure?",
    "options": [
      {
        "text": "Updates to your DB Instance are synchronously replicated across Availability Zones to the standby in order to keep both in sync and protect your latest database updates against DB Instance failure.",
        "correct": true
      },
      {
        "text": "Your database will not resume operation without manual administrative intervention.",
        "correct": false
      },
      {
        "text": "Updates to your DB Instance are asynchronously replicated across Availability Zones to the standby in order to keep both in sync and protect your latest database updates against DB Instance failure.",
        "correct": false
      },
      {
        "text": "Updates to your DB Instance are synchronously replicated across S3 to the standby in order to keep both in sync and protect your latest database updates against DB Instance failure.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Your company has an on-premises multi-tier PHP web application, which recently experienced downtime due to a large burst in web traffic due to a company announcement. Over the coming days, you are expecting similar announcements to drive similar unpredictable bursts, and are looking to find ways to quickly improve your infrastructure's ability to handle unexpected increases in traffic. The application currently consists of 2 tiers: a web tier which consists of a load balancer and several Linux Apache web servers, as well as a database tier which hosts a Linux server hosting a MySQL database. Which scenario below will provide full site functionality, while helping to improve the ability of your application in the short timeframe required?",
    "options": [
      {
        "text": "Failover environment: Create an S3 bucket and configure it for website hosting. Migrate your DNS to Route 53 using zone file import, and leverage Route 53 DNS failover to failover to the S3 hosted website.",
        "correct": false
      },
      {
        "text": "Hybrid environment: Create an AMI, which can be used to launch web servers in EC2. Create an Auto Scaling group, which uses the AMI to scale the web tier based on incoming traffic. Leverage Elastic Load Balancing to balance traffic between on-premises web servers and those hosted in AWS.",
        "correct": false
      },
      {
        "text": "Offload traffic from on-premises environment: Setup a CloudFront distribution, and configure CloudFront to cache objects from a custom origin. Choose to customize your object cache behavior, and select a TTL that objects should exist in cache.",
        "correct": true
      },
      {
        "text": "Migrate to AWS: Use VM Import/Export to quickly convert an on-premises web server to an AMI.",
        "correct": false
      },
      {
        "text": "Create an Auto Scaling group, which uses the imported AMI to scale the web tier based on incoming traffic. Create an RDS read replica and setup replication between the RDS instance and on-premises MySQL server to migrate the database.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "When using consolidated billing there are two account types. What are they?",
    "options": [
      {
        "text": "Paying account and Linked account.",
        "correct": true
      },
      {
        "text": "Parent account and Child account.",
        "correct": false
      },
      {
        "text": "Main account and Sub account.",
        "correct": false
      },
      {
        "text": "Main account and Secondary account.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You have a periodic Image analysis application that gets some files in input, analyzes them and for each file writes some data in output to a text file. The number of files in input per day is high and concentrated in a few hours of the day. Currently you have a server on EC2 with a large EBS volume that hosts the input data and the results. It takes almost 20 hours per day to complete the process. What services could be used to reduce the elaboration time and improve the availability of the solution?",
    "options": [
      {
        "text": "Amazon S3 to store I/O files. SQS to distribute elaboration commands to a group of hosts working in parallel. Auto scaling to dynamically size the group of hosts depending on the length of the SQS queue.",
        "correct": false
      },
      {
        "text": "EBS with Provisioned IOPS (PIOPS) to store I/O files. SNS to distribute elaboration commands to a group of hosts working in parallel. Auto Scaling to dynamically size the group of hosts depending on the number of SNS notifications.",
        "correct": false
      },
      {
        "text": "Amazon S3 to store I/O files. SNS to distribute elaboration commands to a group of hosts working in parallel. Auto scaling to dynamically size the group of hosts depending on the number of SNS notifications.",
        "correct": false
      },
      {
        "text": "EBS with Provisioned IOPS (PIOPS) to store I/O files. SQS to distribute elaboration commands to a group of hosts working in parallel. Auto Scaling to dynamically size the group of hosts depending on the length of the SQS queue.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "While controlling access to Amazon EC2 resources, which of the following acts as a firewall that controls the traffic allowed to reach one or more instances?",
    "options": [
      {
        "text": "A security group.",
        "correct": true
      },
      {
        "text": "An instance type.",
        "correct": false
      },
      {
        "text": "A storage cluster.",
        "correct": false
      },
      {
        "text": "An object.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "The base URI for all requests for instance metadata is [...].",
    "options": [
      {
        "text": "<http://254.169.169.254/latest/>.",
        "correct": false
      },
      {
        "text": "<http://169.169.254.254/latest/>.",
        "correct": false
      },
      {
        "text": "<http://127.0.0.1/latest/>.",
        "correct": false
      },
      {
        "text": "<http://169.254.169.254/latest/>.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "While using the EC2 GET requests as URLs, the [...] is the URL that serves as the entry point for the web service.",
    "options": [
      {
        "text": "token.",
        "correct": false
      },
      {
        "text": "endpoint.",
        "correct": true
      },
      {
        "text": "action.",
        "correct": false
      },
      {
        "text": "None of these.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user is planning to launch a scalable web application. Which of the below mentioned options will not affect the latency of the application?",
    "options": [
      {
        "text": "Region.",
        "correct": false
      },
      {
        "text": "Provisioned IOPS.",
        "correct": true
      },
      {
        "text": "Availability Zone.",
        "correct": false
      },
      {
        "text": "Instance size.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Your firm has uploaded a large amount of aerial image data to S3. In the past, in your on-premises environment, you used a dedicated group of servers to often process this data and used Rabbit MQ, an open source messaging system to get job information to the servers. Once processed, the data would go to tape and be shipped offsite. Your manager told you to stay with the current design, and leverage AWS archival storage and messaging services to minimize cost. Which is correct?",
    "options": [
      {
        "text": "Use SQS for passing job messages. Use Cloud Watch alarms to terminate EC2 worker instances when they become idle. Once data is processed, change the storage class of the S3 objects to Reduced Redundancy Storage.",
        "correct": false
      },
      {
        "text": "Setup Auto-Scaled workers triggered by queue depth that use spot instances to process messages in SQS. Once data is processed, change the storage class of the S3 objects to Reduced Redundancy Storage.",
        "correct": false
      },
      {
        "text": "Setup Auto-Scaled workers triggered by queue depth that use spot instances to process messages in SQS. Once data is processed, change the storage class of the S3 objects to Glacier.",
        "correct": false
      },
      {
        "text": "Use SNS to pass job messages. Use Cloud Watch alarms to terminate spot worker instances when they become idle. Once data is processed, change the storage class of the S3 object to Glacier.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A user has launched 10 EC2 instances inside a placement group. Which of the below mentioned statements is true with respect to the placement group?",
    "options": [
      {
        "text": "All instances must be in the same AZ.",
        "correct": true
      },
      {
        "text": "All instances can be across multiple regions.",
        "correct": false
      },
      {
        "text": "The placement group cannot have more than 5 instances.",
        "correct": false
      },
      {
        "text": "All instances must be in the same region.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A user has created a CloudFormation stack. The stack creates AWS services, such as EC2 instances, ELB, AutoScaling, and RDS. While creating the stack it created EC2, ELB and AutoScaling but failed to create RDS. What will CloudFormation do in this scenario?",
    "options": [
      {
        "text": "Rollback all the changes and terminate all the created services.",
        "correct": true
      },
      {
        "text": "It will wait for the user's input about the error and correct the mistake after the input.",
        "correct": false
      },
      {
        "text": "CloudFormation can never throw an error after launching a few services since it verifies all the steps before launching.",
        "correct": false
      },
      {
        "text": "It will warn the user about the error and ask the user to manually create RDS.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have been asked to design the storage layer for an application. The application requires disk performance of at least 100,000 IOPS. In addition, the storage layer must be able to survive the loss of an individual disk, EC2 instance, or Availability Zone without any data loss. The volume you provide must have a capacity of at least 3 TB. Which of the following designs will meet these objectives?",
    "options": [
      {
        "text": "Instantiate a c3.8xlarge instance in us-east-1. Provision 4x1TB EBS volumes, attach them to the instance, and configure them as a single RAID 5 volume. Ensure that EBS snapshots are performed every 15 minutes.",
        "correct": false
      },
      {
        "text": "Instantiate a c3.8xlarge instance in us-east-1. Provision 3xlTB EBS volumes, attach them to the Instance, and configure them as a single RAID 0 volume. Ensure that EBS snapshots are performed every 15 minutes.",
        "correct": false
      },
      {
        "text": "Instantiate an i2.8xlarge instance in us-east-1a. Create a RAID 0 volume using the four 800GB SSD ephemeral disks provided with the instance. Provision 3x1TB EBS volumes, attach them to the instance, and configure them as a second RAID 0 volume. Configure synchronous, block-level replication from the ephemeral-backed volume to the EBS-backed volume.",
        "correct": false
      },
      {
        "text": "Instantiate a c3.8xlarge instance in us-east-1. Provision an AWS Storage Gateway and configure it for 3 TB of storage and 100,000 IOPS. Attach the volume to the instance.",
        "correct": false
      },
      {
        "text": "Instantiate an i2.8xlarge instance in us-east-1a. Create a RAID 0 volume using the four 800GB SSD ephemeral disks provided with the instance. Configure synchronous, block-level replication to an identically configured instance in us-east-1b.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A company is preparing to give AWS Management Console access to developers. Company policy mandates identity federation and role-based access control. Roles are currently assigned using groups in the corporate Active Directory. What combination of the following will give developers access to the AWS console? (Choose 2 answers)",
    "options": [
      {
        "text": "AWS Directory Service AD Connector.",
        "correct": true
      },
      {
        "text": "AWS Directory Service Simple AD.",
        "correct": false
      },
      {
        "text": "AWS Identity and Access Management groups.",
        "correct": false
      },
      {
        "text": "AWS identity and Access Management roles.",
        "correct": true
      },
      {
        "text": "AWS identity and Access Management users.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Your startup wants to implement an order fulfillment process for selling a personalized gadget that needs an average of 3-4 days to produce with some orders taking up to 6 months. You expect 10 orders per day on your first day, 1000 orders per day after 6 months and 10,000 orders after 12 months. Orders coming in are checked for consistency, then dispatched to your manufacturing plant for production, quality control, packaging, shipment and payment processing. If the product does not meet the quality standards at any stage of the process, employees may force the process to repeat a step. Customers are notified via email about order status and any critical issues with their orders such as payment failure. Your base architecture includes AWS Elastic Beanstalk for your website with an RDS MySQL instance for customer data and orders. How can you implement the order fulfillment process while making sure that the emails are delivered reliably?",
    "options": [
      {
        "text": "Add a business process management application to your Elastic Beanstalk app servers and re-use the RDS database for tracking order status. Use one of the Elastic Beanstalk instances to send emails to customers.",
        "correct": false
      },
      {
        "text": "Use SWF with an Auto Scaling group of activity workers and a decider instance in another Auto Scaling group with min/max=1. Use the decider instance to send emails to customers.",
        "correct": false
      },
      {
        "text": "Use SWF with an Auto Scaling group of activity workers and a decider instance in another Auto Scaling group with min/max=1. Use SES to send emails to customers.",
        "correct": true
      },
      {
        "text": "Use an SQS queue to manage all process tasks. Use an Auto Scaling group of EC2 Instances that poll the tasks and execute them. Use SES to send emails to customers.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A, [...] is an individual, system, or application that interacts with AWS programmatically.",
    "options": [
      {
        "text": "user.",
        "correct": true
      },
      {
        "text": "AWS Account.",
        "correct": false
      },
      {
        "text": "group.",
        "correct": false
      },
      {
        "text": "role.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user is accessing an EC2 instance on the SSH port for IP 10.20.30.40. Which one is a secure way to configure that the instance can be accessed only from this IP?",
    "options": [
      {
        "text": "In the security group, open port 22 for IP 10.20.30.40.",
        "correct": false
      },
      {
        "text": "In the security group, open port 22 for IP 10.20.30.40/32.",
        "correct": true
      },
      {
        "text": "In the security group, open port 22 for IP 10.20.30.40/24.",
        "correct": false
      },
      {
        "text": "In the security group, open port 22 for IP 10.20.30.40/0.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Read Replicas require a transactional storage engine and are only supported for the [...] storage engine.",
    "options": [
      {
        "text": "OracleISAM.",
        "correct": false
      },
      {
        "text": "MSSQLDB.",
        "correct": false
      },
      {
        "text": "InnoDB.",
        "correct": true
      },
      {
        "text": "MyISAM.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "What is Amazon Glacier?",
    "options": [
      {
        "text": "You mean Amazon 'Iceberg': it's a low-cost storage service.",
        "correct": false
      },
      {
        "text": "A security tool that allows to 'freeze' an EBS volume and perform computer forensics on it.",
        "correct": false
      },
      {
        "text": "A low-cost storage service that provides secure and durable storage for data archiving and backup.",
        "correct": true
      },
      {
        "text": "It's a security tool that allows to 'freeze' an EC2 instance and perform computer forensics on it.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You have a content management system running on an Amazon EC2 instance that is approaching 100% CPU utilization. Which option will reduce load on the Amazon EC2 instance?",
    "options": [
      {
        "text": "Create a load balancer, and register the Amazon EC2 instance with it.",
        "correct": false
      },
      {
        "text": "Create a CloudFront distribution, and configure the Amazon EC2 instance as the origin.",
        "correct": true
      },
      {
        "text": "Create an Auto Scaling group from the instance using the Create AutoScaling Group action.",
        "correct": false
      },
      {
        "text": "Create a launch configuration from the instance using the Create launch Configuration action.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Can I initiate a 'forced failover' for my MySQL Multi-AZ DB Instance deployment?",
    "options": [
      {
        "text": "Only in certain regions.",
        "correct": false
      },
      {
        "text": "Only in VPC.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "When controlling access to Amazon EC2 resources, each Amazon EBS Snapshot has a [...] attribute that controls which AWS accounts can use the snapshot.",
    "options": [
      {
        "text": "createVolumePermission.",
        "correct": true
      },
      {
        "text": "LaunchPermission.",
        "correct": false
      },
      {
        "text": "SharePermission.",
        "correct": false
      },
      {
        "text": "RequestPermission.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have decided to change the instance type for instances running in your application tier that is using Auto Scaling. In which area below would you change the instance type definition?",
    "options": [
      {
        "text": "Auto Scaling policy.",
        "correct": false
      },
      {
        "text": "Auto Scaling group.",
        "correct": false
      },
      {
        "text": "Auto Scaling tags.",
        "correct": false
      },
      {
        "text": "Auto Scaling launch configuration.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following statements is true of creating a launch configuration using an EC2 instance?",
    "options": [
      {
        "text": "The launch configuration can be created only using the Query APIs.",
        "correct": false
      },
      {
        "text": "Auto Scaling automatically creates a launch configuration directly from an EC2 instance.",
        "correct": true
      },
      {
        "text": "A user should manually create a launch configuration before creating an Auto Scaling group.",
        "correct": false
      },
      {
        "text": "The launch configuration should be created manually from the AWS CL.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Your company has multiple IT departments, each with their own VPC. Some VPCs are located within the same AWS account, and others in a different AWS account. You want to peer together all VPCs to enable the IT departments to have full access to each others' resources. There are certain limitations placed on VPC peering. Which of the following statements is incorrect in relation to VPC peering?",
    "options": [
      {
        "text": "Private DNS values cannot be resolved between instances in peered VPCs.",
        "correct": false
      },
      {
        "text": "You can have up to 3 VPC peering connections between the same two VPCs at the same time.",
        "correct": true
      },
      {
        "text": "You cannot create a VPC peering connection between VPCs in different regions.",
        "correct": false
      },
      {
        "text": "You have a limit on the number active and pending VPC peering connections that you can have per VP.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A gaming company comes to you and asks you to build them infrastructure for their site. They are not sure how big they will be as with all start ups they have limited money and big ideas. What they do tell you is that if the game becomes successful, like one of their previous games, it may rapidly grow to millions of users and generate tens (or even hundreds) of thousands of writes and reads per second. After considering all of this, you decide that they need a fully managed NoSQL database service that provides fast and predictable performance with seamless scalability. Which of the following databases do you think would best fit their needs?",
    "options": [
      {
        "text": "Amazon DynamoDB.",
        "correct": true
      },
      {
        "text": "Amazon Redshift.",
        "correct": false
      },
      {
        "text": "Any non-relational database.",
        "correct": false
      },
      {
        "text": "Amazon SimpleDB.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A/An [...] acts as a firewall that controls the traffic allowed to reach one or more instances.",
    "options": [
      {
        "text": "security group.",
        "correct": true
      },
      {
        "text": "ACL.",
        "correct": false
      },
      {
        "text": "IAM.",
        "correct": false
      },
      {
        "text": "private IP Addresses.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Your manager has just given you access to multiple VPN connections that someone else has recently set up between all your company's offices. She needs you to make sure that the communication between the VPNs is secure. Which of the following services would be best for providing a low-cost hub-and-spoke model for primary or backup connectivity between these remote offices?",
    "options": [
      {
        "text": "Amazon CloudFront.",
        "correct": false
      },
      {
        "text": "AWS Direct Connect.",
        "correct": false
      },
      {
        "text": "AWS CloudHSM.",
        "correct": false
      },
      {
        "text": "AWS VPN CloudHub.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You need to create a management network using network interfaces for a virtual private cloud (VPC) network. Which of the following statements is incorrect pertaining to Best Practices for ConfiguringNetwork Interfaces.",
    "options": [
      {
        "text": "You can detach secondary (ethN) network interfaces when the instance is running or stopped. However, you can't detach the primary (eth0) interface.",
        "correct": false
      },
      {
        "text": "Launching an instance with multiple network interfaces automatically configures interfaces, private IP addresses, and route tables on the operating system of the instance.",
        "correct": false
      },
      {
        "text": "You can attach a network interface in one subnet to an instance in another subnet in the same VPC, however, both the network interface and the instance must reside in the same Availability Zone.",
        "correct": false
      },
      {
        "text": "Attaching another network interface to an instance is a valid method to increase or double the network bandwidth to or from the dual-homed instance.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A user has launched 10 EC2 instances inside a placement group. Which of the following statements is true in regards to what ability launching your instances into a VPC instead of EC2-Classic gives you?",
    "options": [
      {
        "text": "All of the things listed here.",
        "correct": true
      },
      {
        "text": "Change security group membership for your instances while they're running.",
        "correct": false
      },
      {
        "text": "Assign static private IP addresses to your instances that persist across starts and stops.",
        "correct": false
      },
      {
        "text": "Define network interfaces, and attach one or more network interfaces to your instances.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "In the HQ region you run an hourly batch process reading data from every region to compute cross regional reports that are sent by email to all offices this batch process must be completed as fast as possible to quickly optimize logistics how do you build the database architecture in order to meet the requirements'?",
    "options": [
      {
        "text": "For each regional deployment, use RDS MySQL with a master in the region and a read replica in the HQ region.",
        "correct": true
      },
      {
        "text": "For each regional deployment, use MySQL on EC2 with a master in the region and send hourly EBS snapshots to the HQ region.",
        "correct": false
      },
      {
        "text": "For each regional deployment, use RDS MySQL with a master in the region and send hourly RDS snapshots to the HQ region.",
        "correct": false
      },
      {
        "text": "For each regional deployment, use MySQL on EC2 with a master in the region and use S3 to copy data files hourly to the HQ region.",
        "correct": false
      },
      {
        "text": "Use Direct Connect to connect all regional MySQL deployments to the HQ region and reduce network latency for the batch process.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "What is the average IOPS that the user will get for most of the year as per EC2 SLA if the instance is attached to the EBS optimized instance?",
    "options": [
      {
        "text": "950.",
        "correct": false
      },
      {
        "text": "990.",
        "correct": false
      },
      {
        "text": "1000.",
        "correct": false
      },
      {
        "text": "900.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "You are working with a customer who has 10 TB of archival data that they want to migrate to Amazon Glacier. The customer has a 1-Mbps connection to the Internet. Which service or feature provides the fastest method of getting the data into Amazon Glacier?",
    "options": [
      {
        "text": "Amazon Glacier multipart upload.",
        "correct": true
      },
      {
        "text": "AWS Storage Gateway.",
        "correct": false
      },
      {
        "text": "VM Import/Export.",
        "correct": false
      },
      {
        "text": "AWS Import/Export.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Your manager has asked you to set up a public subnet with instances that can send and receive internet traffic, and a private subnet that can't receive traffic directly from the internet, but can initiate traffic to the internet (and receive responses) through a NAT instance in the public subnet. Hence, the following 3 rules need to be allowed: Inbound SSH traffic. Web servers in the public subnet to read and write to MS SQL servers in the private subnet. Inbound RDP traffic from the Microsoft Terminal Services gateway in the public private subnet. What are the respective ports that need to be opened for this?",
    "options": [
      {
        "text": "Ports 22, 1433, 3389.",
        "correct": true
      },
      {
        "text": "Ports 21, 1433, 3389.",
        "correct": false
      },
      {
        "text": "Ports 25, 1433, 3389.",
        "correct": false
      },
      {
        "text": "Ports 22, 1343, 3999.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "An EC2 instance is connected to an ENI (Elastic Network Interface) in one subnet. What happens to the data on an instance if the instance reboots (intentionally or unintentionally)?",
    "options": [
      {
        "text": "Data will be lost.",
        "correct": false
      },
      {
        "text": "Data persists.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Please select the Amazon EC2 resource which can be tagged.",
    "options": [
      {
        "text": "Key pairs.",
        "correct": false
      },
      {
        "text": "Elastic IP addresses.",
        "correct": false
      },
      {
        "text": "Placement groups.",
        "correct": true
      },
      {
        "text": "Amazon EBS snapshots.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Without [...] you must either create multiple AWS accounts-each with its own billing and subscriptions to AWS products-or your employees must share the security credentials of a single AWS account.",
    "options": [
      {
        "text": "Amazon RDS.",
        "correct": false
      },
      {
        "text": "Amazon Glacier.",
        "correct": false
      },
      {
        "text": "Amazon EMR.",
        "correct": false
      },
      {
        "text": "Amazon IAM.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "An EC2 instance is connected to an ENI (Elastic Network Interface) in one subnet. What happens when you attach an ENI of a different subnet to this EC2 instance?",
    "options": [
      {
        "text": "The EC2 instance follows the rules of the older subnet.",
        "correct": false
      },
      {
        "text": "The EC2 instance follows the rules of both the subnets.",
        "correct": true
      },
      {
        "text": "Not possible, cannot be connected to 2 ENIs.",
        "correct": false
      },
      {
        "text": "The EC2 instance follows the rules of the newer subnet.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have deployed a three-tier web application in a VPC with a CIDR block of 10.0.0.0/28. You initially deploy two web servers, two application servers, two database servers and one NAT instance for a total of seven EC2 instances. The web, application and database servers are deployed across two Availability Zones (AZs). You also deploy an ELB in front of the two web servers, and use Route 53 for DNS. Web traffic gradually increases in the first few days following the deployment, so you attempt to double the number of instances in each tier of the application to handle the new load. Unfortunately some of these new instances fail to launch. Which of the following could be the root cause? (Choose 2 answers)",
    "options": [
      {
        "text": "AWS reserves the first and the last private IP address in each subnet's CIDR block so you do not have enough addresses left to launch all of the new EC2 instances.",
        "correct": false
      },
      {
        "text": "The Internet Gateway (IGW) of your VPC has scaled-up, adding more instances to handle the traffic spike, reducing the number of available private IP addresses for new instance launches.",
        "correct": false
      },
      {
        "text": "The ELB has scaled-up, adding more instances to handle the traffic spike, reducing the number of available private IP addresses for new instance launches.",
        "correct": true
      },
      {
        "text": "AWS reserves one IP address in each subnet's CIDR block for Route 53 so you do not have enough addresses left to launch all of the new EC2 instances.",
        "correct": false
      },
      {
        "text": "AWS reserves the first four and the last IP address in each subnet's CIDR block so you do not have enough addresses left to launch all of the new EC2 instances.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following will cause an immediate DB instance reboot to occur?",
    "options": [
      {
        "text": "You change storage type from standard to PIOPS, and Apply Immediately is set to true.",
        "correct": true
      },
      {
        "text": "You change the DB instance class, and Apply Immediately is set to false.",
        "correct": false
      },
      {
        "text": "You change a static parameter in a DB parameter group.",
        "correct": false
      },
      {
        "text": "You change the backup retention period for a DB instance from 0 to a nonzero value or from a nonzero value to 0, and Apply Immediately is set to false.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "EBS Snapshots occur [...].",
    "options": [
      {
        "text": "Asynchronously.",
        "correct": true
      },
      {
        "text": "Synchronously.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are tasked with moving a legacy application from a virtual machine running Inside your datacenter to an Amazon VPC Unfortunately this app requires access to a number of on-premises services and no one who configured the app still works for your company. Even worse there's no documentation for it. What will allow the application running inside the VPC to reach back and access its internal dependencies without being reconfigured? (Choose 3 answers)",
    "options": [
      {
        "text": "An AWS Direct Connect link between the VPC and the network housing the internal services.",
        "correct": true
      },
      {
        "text": "An Internet Gateway to allow a VPN connection.",
        "correct": false
      },
      {
        "text": "An Elastic IP address on the VPC instance.",
        "correct": false
      },
      {
        "text": "An IP address space that does not conflict with the one on-premises.",
        "correct": true
      },
      {
        "text": "Entries in Amazon Route 53 that allow the Instance to resolve its dependencies' IP addresses.",
        "correct": false
      },
      {
        "text": "A VM Import of the current virtual machine.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company needs to deploy services to an AWS region which they have not previously used. The company currently has an AWS identity and Access Management (IAM) role for the Amazon EC2 instances, which permits the instance to have access to Amazon DynamoDB. The company wants their EC2 instances in the new region to have the same privileges. How should the company achieve this?",
    "options": [
      {
        "text": "Create a new IAM role and associated policies within the new region.",
        "correct": false
      },
      {
        "text": "Assign the existing IAM role to the Amazon EC2 instances in the new region.",
        "correct": true
      },
      {
        "text": "Copy the IAM role and associated policies to the new region and attach it to the instances.",
        "correct": false
      },
      {
        "text": "Create an Amazon Machine Image (AMI) of the instance and copy it to the desired region using the AMI Copy feature.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "If you want to launch Amazon Elastic Compute Cloud (EC2) instances and assign each instance a predetermined private IP address you should:",
    "options": [
      {
        "text": "Launch the instance from a private Amazon Machine Image (AMI).",
        "correct": false
      },
      {
        "text": "Assign a group of sequential Elastic IP address to the instances.",
        "correct": true
      },
      {
        "text": "Launch the instances in the Amazon Virtual Private Cloud (VPC).",
        "correct": false
      },
      {
        "text": "Launch the instances in a Placement Group.",
        "correct": false
      },
      {
        "text": "Use standard EC2 instances since each instance gets a private Domain Name Service (DNS) already.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "When automatic failover occurs, Amazon RDS will emit a DB Instance event to inform you that automatic failover occurred. You can use the [...] to return information about events related to your DB Instance.",
    "options": [
      {
        "text": "FetchFailure.",
        "correct": false
      },
      {
        "text": "DescriveFailure.",
        "correct": false
      },
      {
        "text": "DescribeEvents.",
        "correct": true
      },
      {
        "text": "FetchEvents.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have a Business support plan with AWS. One of your EC2 instances is running Microsoft Windows Server 2008 R2 and you are having problems with the software. Can you receive support from AWS for this software?",
    "options": [
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No, AWS does not support any third-party software.",
        "correct": false
      },
      {
        "text": "No, Microsoft Windows Server 2008 R2 is not supported.",
        "correct": false
      },
      {
        "text": "No, you need to be on the enterprise support plan.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A newspaper organization has a on-premises application which allows the public to search its back catalogue and retrieve individual newspaper pages via a website written in Java They have scanned the old newspapers into JPEGs (approx 17TB) and used Optical Character Recognition (OCR) to populate a commercial search product. The hosting platform and software are now end of life and the organization wants to migrate Its archive to AWS and produce a cost efficient architecture and still be designed for availability and durability. Which is the most appropriate?",
    "options": [
      {
        "text": "Use S3 with reduced redundancy to store and serve the scanned files, install the commercial search application on EC2 Instances and configure with auto-scaling and an Elastic Load Balancer.",
        "correct": false
      },
      {
        "text": "Model the environment using CloudFormation use an EC2 instance running Apache webserver and an open source search application, stripe multiple standard EB5 volumes together to store the JPEGs and search index.",
        "correct": false
      },
      {
        "text": "Use S3 with standard redundancy to store and serve the scanned files, use Cloud5earch for query processing, and use Elastic Beanstalk to host the website across multiple Availability Zones.",
        "correct": true
      },
      {
        "text": "Use a single-AZ RD5 My5QL instance to store the search index 33d the JPEG images use an EC2 instance to serve the website and translate user queries into 5Q",
        "correct": false
      },
      {
        "text": "Use a CloudFront download distribution to serve the JPEGs to the end users and Install the current commercial search product, along with a Java Container Tor the website on EC2 instances and use Route 53 with DNS round-robin.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A Provisioned IOPS volume must be at least [...] GB in size.",
    "options": [
      {
        "text": "1.",
        "correct": false
      },
      {
        "text": "50.",
        "correct": false
      },
      {
        "text": "20.",
        "correct": false
      },
      {
        "text": "10.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "In Amazon EC2, while sharing an Amazon EBS snapshot, can the snapshots with AWS Marketplace product codes be public?",
    "options": [
      {
        "text": "Yes, but only for US-based providers.",
        "correct": false
      },
      {
        "text": "Yes, they can be public.",
        "correct": false
      },
      {
        "text": "No, they cannot be made public.",
        "correct": true
      },
      {
        "text": "Yes, they are automatically made public by the system.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company has an AWS account that contains three VPCs (Dev, Test, and Prod) in the same region. Test is peered to both Prod and Dev. All VPCs have non-overlapping CIDR blocks. The company wants to push minor code releases from Dev to Prod to speed up time to market. Which of the following options helps the company accomplish this?",
    "options": [
      {
        "text": "Create a new peering connection Between Prod and Dev along with appropriate routes.",
        "correct": false
      },
      {
        "text": "Create a new entry to Prod in the Dev route table using the peering connection as the target.",
        "correct": false
      },
      {
        "text": "Attach a second gateway to Dev. Add a new entry in the Prod route table identifying the gateway as the target.",
        "correct": false
      },
      {
        "text": "The VPCs have non-overlapping Cl DR blocks in the same account. The route tables contain local routes for all VPCs.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "The [...] service is targeted at organizations with multiple users or systems that use AWS products such as Amazon EC2, Amazon SimpleDB, and the AWS Management Console.",
    "options": [
      {
        "text": "Amazon RDS.",
        "correct": false
      },
      {
        "text": "AWS Integrity Management.",
        "correct": false
      },
      {
        "text": "AWS Identity and Access Management.",
        "correct": true
      },
      {
        "text": "Amazon EMR.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have just been given a scope for a new client who has an enormous amount of data (petabytes) that he constantly needs analysed. Currently he is paying a huge amount of money for a data warehousing company to do this for him and is wondering if AWS can provide a cheaper solution. Do you think AWS has a solution for this?",
    "options": [
      {
        "text": "Yes. Amazon SimpleDB.",
        "correct": false
      },
      {
        "text": "No. Not presently.",
        "correct": false
      },
      {
        "text": "Yes. Amazon Redshift.",
        "correct": true
      },
      {
        "text": "Yes. Your choice of relational AMIs on Amazon EC2 and EBS.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You have set up an Elastic Load Balancer (ELB) with the usual default settings, which route each request independently to the application instance with the smallest load. However, someone has asked you to bind a user's session to a specific application instance so as to ensure that all requests coming from the user during the session will be sent to the same application instance. AWS has a feature to do this. What is it called?",
    "options": [
      {
        "text": "Connection draining.",
        "correct": false
      },
      {
        "text": "Proxy protocol.",
        "correct": false
      },
      {
        "text": "Tagging.",
        "correct": false
      },
      {
        "text": "Sticky session.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have written a CloudFormation template that creates 1 Elastic Load Balancer fronting 2 EC2 Instances. Which section of the template should you edit so that the DNS of the load balancer is returned upon creation of the stack?",
    "options": [
      {
        "text": "Resources.",
        "correct": false
      },
      {
        "text": "Outputs.",
        "correct": true
      },
      {
        "text": "Parameters.",
        "correct": false
      },
      {
        "text": "Mappings.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "AWS CloudFormation is a service that helps you model and set up your Amazon Web Services resources so that you can spend less time managing those resources and more time focusing on your applications that run in AWS. You create a template that describes all the AWS resources that you want (like Amazon EC2 instances or Amazon RDS DB instances), and AWS CloudFormation takes care of provisioning and configuring those resources for you. What formatting is required for this template?",
    "options": [
      {
        "text": "JSON-formatted document.",
        "correct": true
      },
      {
        "text": "CSS-formatted document.",
        "correct": false
      },
      {
        "text": "XML-formatted document.",
        "correct": false
      },
      {
        "text": "HTML-formatted document.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A user has created an application which will be hosted on EC2. The application makes calls to DynamoDB to fetch certain data. The application is using the DynamoDB SDK to connect with from theEC2 instance. Which of the below mentioned statements is true with respect to the best practice for security in this scenario?",
    "options": [
      {
        "text": "The user should create an IAM user with DynamoDB access and use its credentials within the application to connect with DynamoDB.",
        "correct": false
      },
      {
        "text": "The user should attach an IAM role with DynamoDB access to the EC2 instance.",
        "correct": true
      },
      {
        "text": "The user should create an IAM role, which has EC2 access so that it will allow deploying the application.",
        "correct": false
      },
      {
        "text": "The user should create an IAM user with DynamoDB and EC2 access. Attach the user with the application so that it does not use the root account credentials.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "After setting up an EC2 security group with a cluster of 20 EC2 instances, you find an error in the security group settings. You quickly make changes to the security group settings. When will the changes to the settings be effective?",
    "options": [
      {
        "text": "The settings will be effective immediately for all the instances in the security group.",
        "correct": true
      },
      {
        "text": "The settings will be effective only when all the instances are restarted.",
        "correct": false
      },
      {
        "text": "The settings will be effective for all the instances only after 30 minutes.",
        "correct": false
      },
      {
        "text": "The settings will be effective only for the new instances added to the security group.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Can a user get a notification of each instance start / terminate configured with Auto Scaling?",
    "options": [
      {
        "text": "Yes, if configured with the Launch Config.",
        "correct": false
      },
      {
        "text": "Yes, always.",
        "correct": false
      },
      {
        "text": "Yes, if configured with the Auto Scaling group.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which Amazon storage do you think is the best for my database-style applications that frequently encounter many random reads and writes across the dataset?",
    "options": [
      {
        "text": "None of these.",
        "correct": false
      },
      {
        "text": "Amazon Instance Storage.",
        "correct": false
      },
      {
        "text": "Any of these.",
        "correct": false
      },
      {
        "text": "Amazon EBS.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "In the Amazon RDS Oracle DB engine, the Database Diagnostic Pack and the Database Tuning Pack are only available with [...].",
    "options": [
      {
        "text": "Oracle Standard Edition.",
        "correct": false
      },
      {
        "text": "Oracle Express Edition.",
        "correct": false
      },
      {
        "text": "Oracle Enterprise Edition.",
        "correct": true
      },
      {
        "text": "None of these.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Will my standby RDS instance be in the same Availability Zone as my primary?",
    "options": [
      {
        "text": "Only for Oracle RDS types.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "Only if configured at launch.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "An administrator is using Amazon CloudFormation to deploy a three tier web application that consists of a web tier and application tier that will utilize Amazon DynamoDB for storage. When creating the CloudFormation template, which of the following would allow the application instance access to the DynamoDB tables without exposing API credentials?",
    "options": [
      {
        "text": "Create an Identity and Access Management Role that has the required permissions to read and write from the required DynamoDB table and associate the Role to the application instances by referencing an instance profile.",
        "correct": false
      },
      {
        "text": "Use the Parameter section in the Cloud Formation template to have the user input Access and Secret Keys from an already created IAM user that has the permissions required to read and write from the required DynamoDB table.",
        "correct": false
      },
      {
        "text": "Create an Identity and Access Management Role that has the required permissions to read and write from the required DynamoDB table and reference the Role in the instance profile property of the application instance.",
        "correct": true
      },
      {
        "text": "Create an identity and Access Management user in the CloudFormation template that has permissions to read and write from the required DynamoDB table, use the GetAtt function to retrieve the Access and secret keys and pass them to the application instance through user-data.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "In an experiment, if the minimum size for an Auto Scaling group is 1 instance, which of the following statements holds true when you terminate the running instance?",
    "options": [
      {
        "text": "Auto Scaling must launch a new instance to replace it.",
        "correct": true
      },
      {
        "text": "Auto Scaling will raise an alarm and send a notification to the user for action.",
        "correct": false
      },
      {
        "text": "Auto Scaling must configure the schedule activity that terminates the instance after 5 days.",
        "correct": false
      },
      {
        "text": "Auto Scaling will terminate the experiment.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "True or False: Manually created DB Snapshots are deleted after the DB Instance is deleted.",
    "options": [
      {
        "text": "True.",
        "correct": true
      },
      {
        "text": "False.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Amazon S3 doesn't automatically give a user who creates [...] permission to perform other actions on that bucket or object.",
    "options": [
      {
        "text": "a file.",
        "correct": false
      },
      {
        "text": "a bucket or object.",
        "correct": true
      },
      {
        "text": "a bucket or file.",
        "correct": false
      },
      {
        "text": "a object or file.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company wants to review the security requirements of Glacier. Which of the below mentioned statements is true with respect to the AWS Glacier data security?",
    "options": [
      {
        "text": "All data stored on Glacier is protected with AES-256 serverside encryption.",
        "correct": true
      },
      {
        "text": "All data stored on Glacier is protected with AES-128 serverside encryption.",
        "correct": false
      },
      {
        "text": "The user can set the serverside encryption flag to encrypt the data stored on Glacier.",
        "correct": false
      },
      {
        "text": "The data stored on Glacier is not encrypted by default.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What does Amazon EBS stand for?",
    "options": [
      {
        "text": "Elastic Block Storage.",
        "correct": false
      },
      {
        "text": "Elastic Business Server.",
        "correct": false
      },
      {
        "text": "Elastic Blade Server.",
        "correct": false
      },
      {
        "text": "Elastic Block Store.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have a distributed application that periodically processes large volumes of data across multiple Amazon EC2 Instances. The application is designed to recover gracefully from Amazon EC2 instance failures. You are required to accomplish this task in the most cost-effective way. Which of the following will meet your requirements?",
    "options": [
      {
        "text": "Spot Instances.",
        "correct": true
      },
      {
        "text": "Reserved instances.",
        "correct": false
      },
      {
        "text": "Dedicated instances.",
        "correct": false
      },
      {
        "text": "On-Demand instances.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "What does Amazon SWF stand for?",
    "options": [
      {
        "text": "Simple Web Flow.",
        "correct": false
      },
      {
        "text": "Simple Work Flow.",
        "correct": true
      },
      {
        "text": "Simple Wireless Forms.",
        "correct": false
      },
      {
        "text": "Simple Web Form.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Can you specify the security group that you created for a VPC when you launch an instance in EC2-Classic?",
    "options": [
      {
        "text": "No, you can specify the security group created for EC2-Classic when you launch a VPC instance.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": true
      },
      {
        "text": "No, you can specify the security group created for EC2-Classic to a non-VPC based instance only.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which two methods increases the fault tolerance of the connection to VPC-1? (Choose 2 answers)",
    "options": [
      {
        "text": "Establish a hardware VPN over the internet between VPC-2 and the on-premises network.",
        "correct": false
      },
      {
        "text": "Establish a hardware VPN over the internet between VPC-1 and the on-premises network.",
        "correct": true
      },
      {
        "text": "Establish a new AWS Direct Connect connection and private virtual interface in the same region as VPC-2.",
        "correct": false
      },
      {
        "text": "Establish a new AWS Direct Connect connection and private virtual interface in a different AWS region than VPC-1.",
        "correct": false
      },
      {
        "text": "Establish a new AWS Direct Connect connection and private virtual interface in the same AWS region as VPC-1.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "How would you improve page load times for your users? (Choose 3 answers)",
    "options": [
      {
        "text": "Lower the scale up trigger of your Auto Scaling group to 30% so it scales more aggressively.",
        "correct": false
      },
      {
        "text": "Add an Amazon ElastiCache caching layer to your application for storing sessions and frequent DB queries.",
        "correct": true
      },
      {
        "text": "Configure Amazon CloudFront dynamic content support to enable caching of re-usable content from your site.",
        "correct": true
      },
      {
        "text": "Switch Amazon RDS database to the high memory extra large Instance type.",
        "correct": true
      },
      {
        "text": "Set up a second installation in another region, and use the Amazon Route 53 latency-based routing feature to select the right region.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Typically, you want your application to check whether a request generated an error before you spend any time processing results. The easiest way to find out if an error occurred is to look for an [...] node in the response from the Amazon RDS API.",
    "options": [
      {
        "text": "incorrect.",
        "correct": false
      },
      {
        "text": "error.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Through which of the following interfaces is AWS Identity and Access Management available? A. AWS Management Console. B. Command line interface (CLI). C. IAM Query API. D. Existing libraries.",
    "options": [
      {
        "text": "Only through Command line interface (CLI).",
        "correct": false
      },
      {
        "text": "A, B and C.",
        "correct": false
      },
      {
        "text": "A and C.",
        "correct": false
      },
      {
        "text": "All of the above.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A [...] is a storage device that moves data in sequences of bytes or bits (blocks).",
    "options": [
      {
        "text": "block map.",
        "correct": false
      },
      {
        "text": "storage block.",
        "correct": false
      },
      {
        "text": "mapping device.",
        "correct": false
      },
      {
        "text": "block device.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have just finished setting up an advertisement server in which one of the obvious choices for a service was Amazon Elastic MapReduce( EMR) and are now troubleshooting some weird cluster states that you are seeing. Which of the below is not an Amazon EMR cluster state?",
    "options": [
      {
        "text": "STARTING.",
        "correct": false
      },
      {
        "text": "STOPPED.",
        "correct": true
      },
      {
        "text": "RUNNING.",
        "correct": false
      },
      {
        "text": "WAITING.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A US-based company is expanding their web presence into Europe. The company wants to extend their AWS infrastructure from Northern Virginia (us-east-1) into the Dublin (eu-west-1) region. Which of the following options would enable an equivalent experience for users on both continents?",
    "options": [
      {
        "text": "Use a public-facing load balancer per region to load-balance web traffic, and enable HTTP health checks.",
        "correct": false
      },
      {
        "text": "Use a public-facing load balancer per region to load-balance web traffic, and enable sticky sessions.",
        "correct": false
      },
      {
        "text": "Use Amazon Route 53, and apply a geolocation routing policy to distribute traffic across both regions.",
        "correct": false
      },
      {
        "text": "Use Amazon Route 53, and apply a weighted routing policy to distribute traffic across both regions.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are building infrastructure for a data warehousing solution and an extra request has come through that there will be a lot of business reporting queries running all the time and you are not sure if your current DB instance will be able to handle it. What would be the best solution for this?",
    "options": [
      {
        "text": "DB Parameter Groups.",
        "correct": false
      },
      {
        "text": "Read Replicas.",
        "correct": true
      },
      {
        "text": "Multi-AZ DB Instance deployment.",
        "correct": false
      },
      {
        "text": "Database Snapshots.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "One of the criteria for a new deployment is that the customer wants to use AWS Storage Gateway. However you are not sure whether you should use gateway-cached volumes or gateway-stored volumes or even what the differences are. Which statement below best describes those differences?",
    "options": [
      {
        "text": "Gateway-cached lets you store your data in Amazon Simple Storage Service (Amazon S3) and retain a copy of frequently accessed data subsets locally. Gateway-stored enables you to configure your on-premises gateway to store all your data locally and then asynchronously back up point-in-time snapshots of this data to Amazon S3.",
        "correct": true
      },
      {
        "text": "Gateway-cached is free whilst gateway-stored is not.",
        "correct": false
      },
      {
        "text": "Gateway-cached is up to 10 times faster than gateway-stored.",
        "correct": false
      },
      {
        "text": "Gateway-stored lets you store your data in Amazon Simple Storage Service (Amazon S3) and retain a copy of frequently accessed data subsets locally. Gateway-cached enables you to configure your on-premises gateway to store all your data locally and then asynchronously back up point-in-time snapshots of this data to Amazon S3.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "In Amazon RDS, security groups are ideally used to:",
    "options": [
      {
        "text": "Define maintenance period for database engines.",
        "correct": false
      },
      {
        "text": "Launch Amazon RDS instances in a subnet.",
        "correct": false
      },
      {
        "text": "Create, describe, modify, and delete DB instances.",
        "correct": false
      },
      {
        "text": "Control what IP addresses or EC2 instances can connect to your databases on a DB instance.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "How long does an AWS free usage tier EC2 last for?",
    "options": [
      {
        "text": "Forever.",
        "correct": false
      },
      {
        "text": "12 Months upon signup.",
        "correct": true
      },
      {
        "text": "1 Month upon signup.",
        "correct": false
      },
      {
        "text": "6 Months upon signup.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "After you recommend Amazon Redshift to a client as an alternative solution to paying data warehouses to analyze his data, your client asks you to explain why you are recommending Redshift. Which of the following would be a reasonable response to his request?",
    "options": [
      {
        "text": "It has high performance at scale as data and query complexity grows.",
        "correct": false
      },
      {
        "text": "It prevents reporting and analytic processing from interfering with the performance of OLTP workloads.",
        "correct": false
      },
      {
        "text": "You don't have the administrative burden of running your own data warehouse and dealing with setup, durability, monitoring, scaling, and patching.",
        "correct": false
      },
      {
        "text": "All answers listed are a reasonable response to his question.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You can seamlessly join an EC2 instance to your directory domain. What connectivity do you need to be able to connect remotely to this instance?",
    "options": [
      {
        "text": "You must have IP connectivity to the instance from the network you are connecting from.",
        "correct": true
      },
      {
        "text": "You must have the correct encryption keys to connect to the instance remotely.",
        "correct": false
      },
      {
        "text": "You must have enough bandwidth to connect to the instance.",
        "correct": false
      },
      {
        "text": "You must use MFA authentication to be able to connect to the instance remotely.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Does Amazon DynamoDB support both increment and decrement atomic operations?",
    "options": [
      {
        "text": "Only increment, since decrement are inherently impossible with DynamoDB's data model.",
        "correct": false
      },
      {
        "text": "No, neither increment nor decrement operations.",
        "correct": false
      },
      {
        "text": "Yes, both increment and decrement operations.",
        "correct": true
      },
      {
        "text": "Only decrement, since increment are inherently impossible with DynamoDB's data model.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have multiple Amazon EC2 instances running in a cluster across multiple Availability Zones within the same region. What combination of the following should be used to ensure the highest network performance (packets per second), lowest latency, and lowest jitter? (Choose 3 answers)",
    "options": [
      {
        "text": "Amazon EC2 placement groups.",
        "correct": true
      },
      {
        "text": "Enhanced networking.",
        "correct": true
      },
      {
        "text": "Amazon PV AMI.",
        "correct": false
      },
      {
        "text": "Amazon HVM AMI.",
        "correct": true
      },
      {
        "text": "Amazon Linux.",
        "correct": false
      },
      {
        "text": "Amazon VPC.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "If an Amazon EBS volume is the root device of an instance, can I detach it without stopping the instance?",
    "options": [
      {
        "text": "Yes but only if Windows instance.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": true
      },
      {
        "text": "Yes but only if a Linux instance.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "True or False: When you add a rule to a DB security group, you do not need to specify port number or protocol.",
    "options": [
      {
        "text": "Depends on the ROMS used.",
        "correct": false
      },
      {
        "text": "True.",
        "correct": true
      },
      {
        "text": "False.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Before I delete an EBS volume, what can I do if I want to recreate the volume later?",
    "options": [
      {
        "text": "Create a copy of the EBS volume (not a snapshot).",
        "correct": false
      },
      {
        "text": "Store a snapshot of the volume.",
        "correct": true
      },
      {
        "text": "Download the content to an EC2 instance",
        "correct": false
      },
      {
        "text": "Back up the data in to a physical disk.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "An accountant asks you to design a small VPC network for him and, due to the nature of his business, just needs something where the workload on the network will be low, and dynamic data will be accessed infrequently. Being an accountant, low cost is also a major factor. Which EBS volume type would best suit his requirements?",
    "options": [
      {
        "text": "Magnetic.",
        "correct": true
      },
      {
        "text": "Any, as they all perform the same and cost the same.",
        "correct": false
      },
      {
        "text": "General Purpose (SSD).",
        "correct": false
      },
      {
        "text": "Magnetic or Provisioned IOPS (SSD).",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Your company currently has a 2-tier web application running in an on-premises data center. You have experienced several infrastructure failures in the past two months resulting in significant financial losses. Your CIO is strongly agreeing to move the application to AWS. While working on achieving buy-in from the other company executives, he asks you to develop a disaster recovery plan to help improve Business continuity in the short term. He specifies a target Recovery Time Objective (RTO) of 4 hours and a Recovery Point Objective (RPO) of 1 hour or less. He also asks you to implement the solution within 2 weeks. Your database is 200GB in size and you have a 20Mbps Internet connection. How would you do this while minimizing costs?",
    "options": [
      {
        "text": "Create an EBS backed private AMI which includes a fresh install of your application. Develop a CloudFormation template which includes your AMI and the required EC2, AutoScaling, and ELB resources to support deploying the application across Multiple Availability Zones. Asynchronously replicate transactions from your on-premises database to a database instance in AWS across a secure VPN connection.",
        "correct": true
      },
      {
        "text": "Deploy your application on EC2 instances within an Auto Scaling group across multiple availability zones. Asynchronously replicate transactions from your on-premises database to a database instance in AWS across a secure VPN connection.",
        "correct": false
      },
      {
        "text": "Create an EBS backed private AMI which includes a fresh install of your application. Setup a script in your data center to backup the local database every 1 hour and to encrypt and copy the resulting file to an S3 bucket using multi-part upload.",
        "correct": false
      },
      {
        "text": "Install your application on a compute-optimized EC2 instance capable of supporting the application's average load. Synchronously replicate transactions from your on-premises database to a database instance in AWS across a secure Direct Connect connection.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A customer implemented AWS Storage Gateway with a gateway-cached volume at their main office. An event takes the link between the main and branch office offline. Which methods will enable the branch office to access their data? (Choose 3 answers)",
    "options": [
      {
        "text": "Use a HTTPS GET to the Amazon S3 bucket where the files are located.",
        "correct": false
      },
      {
        "text": "Restore by implementing a lifecycle policy on the Amazon S3 bucket.",
        "correct": false
      },
      {
        "text": "Make an Amazon Glacier Restore API ca ll to load the files into another Amazon S3 bucket within four to six hours.",
        "correct": false
      },
      {
        "text": "Launch a new AWS Storage Gateway instance AMI in Amazon EC2, and restore from a gateway snapshot.",
        "correct": true
      },
      {
        "text": "Create an Amazon EBS volume from a gateway snapshot, and mount it to an Amazon EC2 instance.",
        "correct": true
      },
      {
        "text": "Launch an AWS Storage Gateway virtual iSCSI device at the branch office, and restore from a gateway snapshot.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Your customer is willing to consolidate their log streams (access logs, application logs, security logs, etc.) in one single system. Once consolidated, the customer wants to analyze these logs in real-time based on heuristics. From time to time, the customer needs to validate heuristics, which requires going back to data samples extracted from the last 12 hours. What is the best approach to meet your customer's requirements?",
    "options": [
      {
        "text": "Send all the log events to Amazon SQS. Setup an Auto Scaling group of EC2 servers to consume the logs and apply the heuristics.",
        "correct": false
      },
      {
        "text": "Send all the log events to Amazon Kinesis. Develop a client process to apply heuristics on the logs.",
        "correct": true
      },
      {
        "text": "Configure Amazon Cloud Trail to receive custom logs. Use EMR to apply heuristics to the logs.",
        "correct": false
      },
      {
        "text": "Setup an Auto Scaling group of EC2 syslogd servers. Store the logs on S3. Use EMR to apply heuristics on the logs.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Can the string value of 'Key' be prefixed with laws?",
    "options": [
      {
        "text": "No.",
        "correct": true
      },
      {
        "text": "Only for EC2 not S3.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "Only for S3 not EC.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are configuring your company's application to use Auto Scaling and need to move user state information. Which of the following AWS services provides a shared data store with durability and low latency?",
    "options": [
      {
        "text": "AWS ElastiCache Memcached.",
        "correct": false
      },
      {
        "text": "Amazon Simple Storage Service.",
        "correct": true
      },
      {
        "text": "Amazon EC2 instance storage.",
        "correct": false
      },
      {
        "text": "Amazon DynamoDB.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Your company previously configured a heavily used, dynamically routed VPN connection between your on-premises data center and AWS. You recently provisioned a DirectConnect connection and would like to start using the new connection. After configuring DirectConnect settings in the AWS Console, which of the following options will provide the most seamless transition for your users?",
    "options": [
      {
        "text": "Delete your existing VPN connection to avoid routing loops. Configure your DirectConnect router with the appropriate settings and verify network traffic is leveraging DirectConnect.",
        "correct": false
      },
      {
        "text": "Configure your DirectConnect router with a higher BGP priority than your VPN router. Verify network traffic is leveraging DirectConnect and then delete your existing VPN connection.",
        "correct": false
      },
      {
        "text": "Update your VPC route tables to point to the DirectConnect connection. Configure your DirectConnect router with the appropriate settings. Verify network traffic is leveraging DirectConnect and then delete the VPN connection.",
        "correct": false
      },
      {
        "text": "Configure your DirectConnect router. Update your VPC route tables to point to the DirectConnect connection. Configure your VPN connection with a higher BGP priority and verify network traffic is leveraging the DirectConnect connection.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "After setting up several database instances in Amazon Relational Database Service (Amazon RDS) you decide that you need to track the performance and health of your databases. How can you do this?",
    "options": [
      {
        "text": "Subscribe to Amazon RDS events to be notified when changes occur with a DB instance, DB snapshot, DB parameter group, or DB security group.",
        "correct": false
      },
      {
        "text": "Use the free Amazon CloudWatch service to monitor the performance and health of a DB instance.",
        "correct": false
      },
      {
        "text": "All of the items listed will track the performance and health of a database.",
        "correct": true
      },
      {
        "text": "View, download, or watch database log files using the Amazon RDS console or Amazon RDS APIs. You can also query some database log files that are loaded into database tables.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "You deployed your company website using Elastic Beanstalk and you enabled log file rotation to S3. An Elastic MapReduce job is periodically analyzing the logs on S3 to build a usage dashboard that you share with your CIO. You recently improved overall performance of the website using CloudFront for dynamic content delivery and your website as the origin. After this architectural change, the usage dashboard shows that the traffic on your website dropped by an order of magnitude. How do you fix your usage dashboard?",
    "options": [
      {
        "text": "Enable CloudFront to deliver access logs to S3 and use them as input of the Elastic MapReduce job.",
        "correct": true
      },
      {
        "text": "Turn on Cloud Trail and use trail log tiles on S3 as input of the Elastic MapReduce job.",
        "correct": false
      },
      {
        "text": "Change your log collection process to use Cloud Watch ELB metrics as input of the Elastic Map Reduce job.",
        "correct": false
      },
      {
        "text": "Use Elastic Beanstalk 'Rebuild Environment' option to update log delivery to the Elastic Map Reduce job.",
        "correct": false
      },
      {
        "text": "Use Elastic Beanstalk 'Restart App server(s)' option to update log delivery to the Elastic Map Reduce job.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A customer has a 10 GB AWS Direct Connect connection to an AWS region where they have a web application hosted on Amazon Elastic Computer Cloud (EC2). The application has dependencies on an on-premises mainframe database that uses a BASE (Basic Available. Sort stale Eventual consistency) rather than an ACID (Atomicity. Consistency isolation. Durability) consistency model. The application is exhibiting undesirable behavior because the database is not able to handle the volume of writes. How can you reduce the load on your on-premises database resources in the most cost-effective way?",
    "options": [
      {
        "text": "Use an Amazon Elastic MapReduce (EMR) S3DistCp as a synchronization mechanism between the on-premises database and a Hadoop cluster on AWS.",
        "correct": false
      },
      {
        "text": "Modify the application to write to an Amazon SQS queue and develop a worker process to flush the queue to the on-premises database.",
        "correct": true
      },
      {
        "text": "Modify the application to use DynamoDB to feed an EMR cluster which uses a map function to write to the on-premises database.",
        "correct": false
      },
      {
        "text": "Provision an RDS read-replica database on AWS to handle the writes and synchronize the two databases using Data Pipeline.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "You are very concerned about security on your network because you have multiple programmers testing APIs and SDKs and you have no idea what is happening. You think CloudTrail may help but are not sure what it does. Which of the following statements best describes the AWS service CloudTrail?",
    "options": [
      {
        "text": "With AWS CloudTrail you can get a history of AWS API calls and related events for your account.",
        "correct": true
      },
      {
        "text": "With AWS CloudTrail you can get a history of IAM users for your account.",
        "correct": false
      },
      {
        "text": "With AWS CloudTrail you can get a history of S3 logfiles for your account.",
        "correct": false
      },
      {
        "text": "With AWS CloudTrail you can get a history of CloudFormation JSON scripts used for your account.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Every user you create in the IAM system starts with [...].",
    "options": [
      {
        "text": "partial permissions.",
        "correct": false
      },
      {
        "text": "full permissions.",
        "correct": false
      },
      {
        "text": "no permissions.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Amazon S3 allows you to set per-file permissions to grant read and/or write access. However you have decided that you want an entire bucket with 100 files already in it to be accessible to the public. You don't want to go through 100 files individually and set permissions. What would be the best way to do this?",
    "options": [
      {
        "text": "Move the bucket to a new region.",
        "correct": false
      },
      {
        "text": "Add a bucket policy to the bucket.",
        "correct": true
      },
      {
        "text": "Move the files to a new bucket.",
        "correct": false
      },
      {
        "text": "Use Amazon EBS instead of S3.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are designing an SSUTLS solution that requires HTTPS clients to be authenticated by the Web server using client certificate authentication. The solution must be resilient. Which of the following options would you consider for configuring the web server infrastructure? (Choose 2 answers)",
    "options": [
      {
        "text": "Configure ELB with TCP listeners on TCP/4d3. And place the Web servers behind it.",
        "correct": true
      },
      {
        "text": "Configure your Web servers with EIPS Place the Web servers in a Route 53 Record Set and configure health checks against all Web servers.",
        "correct": true
      },
      {
        "text": "Configure ELB with HTTPS listeners, and place the Web servers behind it.",
        "correct": false
      },
      {
        "text": "Configure your web servers as the origins for a CloudFront distribution. Use custom SSL certificates on your CloudFront distribution.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which of the following are use cases for Amazon DynamoDB? (Choose 3 answers)",
    "options": [
      {
        "text": "Storing BLOB data.",
        "correct": false
      },
      {
        "text": "Managing web sessions.",
        "correct": true
      },
      {
        "text": "Storing JSON documents.",
        "correct": true
      },
      {
        "text": "Storing metadata for Amazon S3 objects.",
        "correct": true
      },
      {
        "text": "Running relational joins and complex updates.",
        "correct": false
      },
      {
        "text": "Storing large amounts of infrequently accessed data.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have been asked to set up a database in AWS that will require frequent and granular updates. You know that you will require a reasonable amount of storage space but are not sure of the best option. What is the recommended storage option when you run a database on an instance with the above criteria?",
    "options": [
      {
        "text": "Amazon S3.",
        "correct": false
      },
      {
        "text": "Amazon EBS.",
        "correct": true
      },
      {
        "text": "AWS Storage Gateway.",
        "correct": false
      },
      {
        "text": "Amazon Glacier.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "An application hosted at the EC2 instance receives an HTTP request from ELB. The same request has an X-Forwarded-For header, which has three IP addresses. Which system's IP will be a part of this header?",
    "options": [
      {
        "text": "Previous Request IP address.",
        "correct": false
      },
      {
        "text": "Client IP address.",
        "correct": false
      },
      {
        "text": "All of the answers listed here.",
        "correct": true
      },
      {
        "text": "Load Balancer IP address.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "An organization has developed a mobile application which allows end users to capture a photo on their mobile device, and store it inside an application. The application internally uploads the data to AWS S3. The organization wants each user to be able to directly upload data to S3 using their Google ID. How will the mobile app allow this?",
    "options": [
      {
        "text": "Use the AWS Web identity federation for mobile applications, and use it to generate temporary security credentials for each user.",
        "correct": true
      },
      {
        "text": "It is not possible to connect to AWS S3 with a Google I",
        "correct": false
      },
      {
        "text": "Create an IAM user every time a user registers with their Google ID and use IAM to upload files to S3.",
        "correct": false
      },
      {
        "text": "Create a bucket policy with a condition which allows everyone to upload if the login ID has a Google part to it.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You must increase storage size in increments of at least [...].",
    "options": [
      {
        "text": "40.",
        "correct": false
      },
      {
        "text": "20.",
        "correct": false
      },
      {
        "text": "50.",
        "correct": false
      },
      {
        "text": "10.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You need to set up a security certificate for a client's e-commerce website as it will use the HTTPS protocol. Which of the below AWS services do you need to access to manage your SSL server certificate?",
    "options": [
      {
        "text": "AWS Directory Service.",
        "correct": false
      },
      {
        "text": "AWS Identity & Access Management.",
        "correct": true
      },
      {
        "text": "AWS CloudFormation.",
        "correct": false
      },
      {
        "text": "Amazon Route 53.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "After setting up a Virtual Private Cloud (VPC) network, a more experienced cloud engineer suggests that to achieve low network latency and high network throughput you should look into setting up a placement group. You know nothing about this, but begin to do some research about it and are especially curious about its limitations. Which of the below statements is wrong in describing the limitations of a placement group?",
    "options": [
      {
        "text": "Although launching multiple instance types into a placement group is possible, this reduces the likelihood that the required capacity will be available for your launch to succeed.",
        "correct": false
      },
      {
        "text": "A placement group can span multiple Availability Zones.",
        "correct": true
      },
      {
        "text": "You can't move an existing instance into a placement group.",
        "correct": false
      },
      {
        "text": "A placement group can span peered VPCs.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "True or False: When you perform a restore operation to a point in time or from a DB Snapshot, a new DB Instance is created with a new endpoint.",
    "options": [
      {
        "text": "True.",
        "correct": true
      },
      {
        "text": "False.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What is the Reduced Redundancy option in Amazon S3?",
    "options": [
      {
        "text": "Less redundancy for a lower cost.",
        "correct": true
      },
      {
        "text": "It doesn't exist in Amazon S3, but in Amazon EBS.",
        "correct": false
      },
      {
        "text": "It allows you to destroy any copy of your files outside a specific jurisdiction.",
        "correct": false
      },
      {
        "text": "It doesn't exist at all.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You are setting up your first Amazon Virtual Private Cloud (Amazon VPC) so you decide to use the VPC wizard in the AWS console to help make it easier for you. Which of the following statements is correct regarding instances that you launch into a default subnet via the VPC wizard?",
    "options": [
      {
        "text": "Instances that you launch into a default subnet receive a public IP address and 10 private IP addresses.",
        "correct": false
      },
      {
        "text": "Instances that you launch into a default subnet receive both a public IP address and a private IP address.",
        "correct": true
      },
      {
        "text": "Instances that you launch into a default subnet don't receive any ip addresses and you need to define them manually.",
        "correct": false
      },
      {
        "text": "Instances that you launch into a default subnet receive a public IP address and 5 private IP addresses.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "For which of the following use cases are Simple Workflow Service (SWF) and Amazon EC2 an appropriate solution? (Choose 2 answers)",
    "options": [
      {
        "text": "Using as an endpoint to collect thousands of data points per hour from a distributed fleet of sensors.",
        "correct": false
      },
      {
        "text": "Managing a multi-step and multi-decision checkout process of an e-commerce website.",
        "correct": true
      },
      {
        "text": "Orchestrating the execution of distributed and auditable business processes.",
        "correct": true
      },
      {
        "text": "Using as an SNS (Simple Notification Service) endpoint to trigger execution of video transcoding jobs.",
        "correct": false
      },
      {
        "text": "Using as a distributed session store for your web application.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following instance types are available as Amazon EBS-backed only? (Choose 2 answers)",
    "options": [
      {
        "text": "General purpose T2.",
        "correct": true
      },
      {
        "text": "General purpose M3.",
        "correct": false
      },
      {
        "text": "Compute-optimized C4.",
        "correct": false
      },
      {
        "text": "Compute-optimized C3.",
        "correct": true
      },
      {
        "text": "Storage-optimized 12.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "True or False: Without IAM, you cannot control the tasks a particular user or system can do and what AWS resources they might use.",
    "options": [
      {
        "text": "True.",
        "correct": true
      },
      {
        "text": "False.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What does Amazon ELB stand for?",
    "options": [
      {
        "text": "Elastic Linux Box.",
        "correct": false
      },
      {
        "text": "Encrypted Linux Box.",
        "correct": false
      },
      {
        "text": "Encrypted Load Balancing.",
        "correct": false
      },
      {
        "text": "Elastic Load Balancing.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A read only news reporting site with a combined web and application tier and a database tier that receives large and unpredictable traffic demands must be able to respond to these traffic fluctuations automatically. What AWS services should be used meet these requirements?",
    "options": [
      {
        "text": "Stateless instances for the web and application tier synchronized using Elasticache Memcached in an autoscaimg group monitored with CloudWatch. And RDSwith read replicas.",
        "correct": true
      },
      {
        "text": "Stateful instances for the web and application tier in an autoscaling group monitored with CloudWatch and RDS with read replicas.",
        "correct": false
      },
      {
        "text": "Stateful instances for the web and application tier in an autoscaling group monitored with CloudWatch and multi-AZ RDS.",
        "correct": false
      },
      {
        "text": "Stateless instances for the web and application tier synchronized using ElastiCache Memcached in an autoscaling group monitored with CloudWatch and multi-AZ RDS.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "In Amazon AWS, which of the following statements is true of key pairs?",
    "options": [
      {
        "text": "Key pairs are used only for Amazon SDKs.",
        "correct": false
      },
      {
        "text": "Key pairs are used only for Amazon EC2 and Amazon CloudFront.",
        "correct": true
      },
      {
        "text": "Key pairs are used only for Elastic Load Balancing and AWS IA.",
        "correct": false
      },
      {
        "text": "Key pairs are used for all Amazon services.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What does Amazon ElastiCache provide?",
    "options": [
      {
        "text": "A service by this name doesn't exist. Perhaps you mean Amazon CloudCache.",
        "correct": false
      },
      {
        "text": "A virtual server with a huge amount of memory.",
        "correct": false
      },
      {
        "text": "A managed In-memory cache service.",
        "correct": true
      },
      {
        "text": "An Amazon EC2 instance with the Memcached software already pre-installed.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "What are the two permission types used by AWS?",
    "options": [
      {
        "text": "Resource-based and Product-based.",
        "correct": false
      },
      {
        "text": "Product-based and Service-based.",
        "correct": false
      },
      {
        "text": "Service-based.",
        "correct": false
      },
      {
        "text": "User-based and Resource-based.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "In AWS CloudHSM, in addition to the AWS recommendation that you use two or more HSM appliances in a high-availability configuration to prevent the loss of keys and data, you can also perform a remote backup/restore of a Luna SA partition if you have purchased a:",
    "options": [
      {
        "text": "Luna Restore HS.",
        "correct": false
      },
      {
        "text": "Luna Backup HS.",
        "correct": true
      },
      {
        "text": "Luna HS.",
        "correct": false
      },
      {
        "text": "Luna SA HS.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "An organization has a statutory requirement to protect the data at rest for the S3 objects. Which of the below mentioned options need not be enabled by the organization to achieve data security?",
    "options": [
      {
        "text": "MFA delete for S3 objects.",
        "correct": false
      },
      {
        "text": "Client side encryption.",
        "correct": false
      },
      {
        "text": "Bucket versioning.",
        "correct": false
      },
      {
        "text": "Data replication.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Your company is in the process of developing a next generation pet collar that collects biometric information to assist families with promoting healthy lifestyles for their pets. Each collar will push 30kb of biometric data in JSON format every 2 seconds to a collection platform that will process and analyze the data providing health trending information back to the pet owners and veterinarians via a web portal. Management has tasked you to architect the collection platform ensuring the following requirements are met. Provide the ability for real-time analytics of the inbound biometric data. Ensure processing of the biometric data is highly durable, elastic and parallel. The results of the analytic processing should be persisted for data mining. Which architecture outlined below will meet the initial requirements for the collection platform?",
    "options": [
      {
        "text": "Utilize S3 to collect the inbound sensor data, analyze the data from S3 with a daily scheduled Data Pipeline and save the results to a Redshift Cluster.",
        "correct": false
      },
      {
        "text": "Utilize Amazon Kinesis to collect the inbound sensor data, analyze the data with Kinesis clients and save the results to a Redshift cluster using EMR.",
        "correct": true
      },
      {
        "text": "Utilize SQS to collect the inbound sensor data, analyze the data from SQS with Amazon Kinesis and save the results to a Microsoft SQL Server RDS instance.",
        "correct": false
      },
      {
        "text": "Utilize EMR to collect the inbound sensor data, analyze the data from EMR with Amazon Kinesis and save the results to DynamoDB.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following approaches provides the lowest cost for Amazon Elastic Block Store snapshots while giving you the ability to fully restore data?",
    "options": [
      {
        "text": "Maintain two snapshots: the original snapshot and the latest incremental snapshot.",
        "correct": true
      },
      {
        "text": "Maintain a volume snapshot; subsequent snapshots will overwrite one another",
        "correct": false
      },
      {
        "text": "Maintain a single snapshot the latest snapshot is both Incremental and complete.",
        "correct": false
      },
      {
        "text": "Maintain the most current snapshot, archive the original and incremental to Amazon Glacier.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You have a video transcoding application running on Amazon EC2. Each instance polls a queue to find out which video should be transcoded, and then runs a transcoding process. If this process is interrupted, the video will be transcoded by another instance based on the queuing system. You have a large backlog of videos which need to be transcoded and would like to reduce this backlog by adding more instances. You will need these instances only until the backlog is reduced. Which type of Amazon EC2 instances should you use to reduce the backlog in the most cost efficient way?",
    "options": [
      {
        "text": "Reserved instances.",
        "correct": false
      },
      {
        "text": "Spot instances.",
        "correct": true
      },
      {
        "text": "Dedicated instances.",
        "correct": false
      },
      {
        "text": "On-demand instances.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What does the AWS Storage Gateway provide?",
    "options": [
      {
        "text": "It allows to integrate on-premises IT environments with Cloud Storage.",
        "correct": true
      },
      {
        "text": "A direct encrypted connection to Amazon S3.",
        "correct": false
      },
      {
        "text": "It's a backup solution that provides an on-premises Cloud storage.",
        "correct": false
      },
      {
        "text": "It provides an encrypted SSL endpoint for backups in the Cloud.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have recently joined a startup company building sensors to measure street noise and air quality in urban areas. The company has been running a pilot deployment of around 100 sensors for 3 months. Each sensor uploads 1KB of sensor data every minute to a backend hosted on AWS. During the pilot, you measured a peak of 10 IOPS on the database, and you stored an average of 3GB of sensor data per month in the database. The current deployment consists of a load-balanced auto scaled Ingestion layer using EC2 instances and a PostgreSQL RDS database with 500GB standard storage. The pilot is considered a success and your CEO has managed to get the attention of some potential investors. The business plan requires a deployment of at least 100K sensors which needs to be supported by the backend. You also need to store sensor data for at least two years to be able to compare year over year improvements. To secure funding, you have to make sure that the platform meets these requirements and leaves room for further scaling. Which setup will meet the requirements?",
    "options": [
      {
        "text": "Add an SQS queue to the ingestion layer to buffer writes to the RDS instance.",
        "correct": false
      },
      {
        "text": "Ingest data into a DynamoDB table and move old data to a Redshift cluster.",
        "correct": false
      },
      {
        "text": "Replace the RDS instance with a 6 node Redshift cluster with 96TB of storage.",
        "correct": true
      },
      {
        "text": "Keep the current architecture but upgrade RDS storage to 3TB and 10K provisioned IOPS.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "After a major security breach your manager has requested a report of all users and their credentials in AWS. You discover that in IAM you can generate and download a credential report that lists all users in your account and the status of their various credentials, including passwords, access keys, MFA devices, and signing certificates. Which following statement is incorrect in regards to the use of credential reports?",
    "options": [
      {
        "text": "Credential reports are downloaded XML files.",
        "correct": true
      },
      {
        "text": "You can get a credential report using the AWS Management Console, the AWS CLI, or the IAM API.",
        "correct": false
      },
      {
        "text": "You can use the report to audit the effects of credential lifecycle requirements, such as password rotation.",
        "correct": false
      },
      {
        "text": "You can generate a credential report as often as once every four hours.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What is the maximum response time for a Business level Premium Support case?",
    "options": [
      {
        "text": "30 minutes.",
        "correct": false
      },
      {
        "text": "1 hour.",
        "correct": true
      },
      {
        "text": "12 hours.",
        "correct": false
      },
      {
        "text": "10 minutes.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Per the AWS Acceptable Use Policy, penetration testing of EC2 instances",
    "options": [
      {
        "text": "May be performed by AWS, and will be performed by AWS upon customer request.",
        "correct": false
      },
      {
        "text": "May be performed by AWS, and is periodically performed by AWS.",
        "correct": true
      },
      {
        "text": "Are expressly prohibited under all circumstances.",
        "correct": false
      },
      {
        "text": "May be performed by the customer on their own instances with prior authorization from AWS.",
        "correct": false
      },
      {
        "text": "May be performed by the customer on their own instances, only if performed from EC2 instances.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which of the following features are provided by Amazon EC2?",
    "options": [
      {
        "text": "Exadata Database Machine, Optimized Storage Management, Flashback Technology, and Data Warehousing.",
        "correct": false
      },
      {
        "text": "Instances, Amazon Machine Images (AMIs), Key Pairs, Amazon EBS Volumes, Firewall, Elastic IP address, Tags, and Virtual Private Clouds (VPCs).",
        "correct": true
      },
      {
        "text": "Real Application Clusters (RAC), Elasticache Machine Images (EMIs), Data Warehousing, Flashback Technology, Dynamic IP address.",
        "correct": false
      },
      {
        "text": "Exadata Database Machine, Real Application Clusters (RAC), Data Guard, Table and Index Partitioning, and Data Pump Compression.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "True or False: If you add a tag that has the same key as an existing tag on a DB Instance, the new value overwrites the old value.",
    "options": [
      {
        "text": "True.",
        "correct": true
      },
      {
        "text": "False.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You decide that you need to create a number of Auto Scaling groups to try and save some money as you have noticed that at certain times most of your EC2 instances are not being used. By default, what is the maximum number of Auto Scaling groups that AWS will allow you to create?",
    "options": [
      {
        "text": "12.",
        "correct": false
      },
      {
        "text": "Unlimited.",
        "correct": false
      },
      {
        "text": "20.",
        "correct": true
      },
      {
        "text": "2.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "After moving an E-Commerce website for a client from a dedicated server to AWS you have also set up auto scaling to perform health checks on the instances in your group and replace instances that fail these checks. Your client has come to you with his own health check system that he wants you to use as it has proved to be very useful prior to his site running on AWS. What do you think would be an appropriate response to this given all that you know about auto scaling?",
    "options": [
      {
        "text": "It is not possible to implement your own health check system. You need to use AWSs health check system.",
        "correct": false
      },
      {
        "text": "It is not possible to implement your own health check system due to compatibility issues.",
        "correct": false
      },
      {
        "text": "It is possible to implement your own health check system and then send the instance's health information directly from your system to Cloud Watch.",
        "correct": true
      },
      {
        "text": "It is possible to implement your own health check system and then send the instance's health information directly from your system to Cloud Watch but only in the US East (Virginia) region.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You've been brought in as solutions architect to assist an enterprise customer with their migration of an e-commerce platform to Amazon Virtual Private Cloud (VPC) The previous architect has already deployed a 3-tier VPC, The configuration is as follows. VPC: vpc-2f8bc447. IGW: igw-2d8bc445. NACL: ad-208bc448. 5ubnets and Route Tables: Web servers: subnet-258bc44d. Application servers: subnet-248bc44c. Database servers: subnet-9189c6f9. Route Tables: rrb-218bc449, rtb-238bc44b. Associations: subnet-258bc44d: rtb-218bc449, subnet-248bc44c: rtb-238bc44b, subnet-9189c6f9: rtb-238bc44b. You are now ready to begin deploying EC2 instances into the VPC Web servers must have direct access to the internet Application and database servers cannot have direct access to the internet. Which configuration below will allow you the ability to remotely administer your application and database servers, as well as allow these servers to retrieve updates from the Internet?",
    "options": [
      {
        "text": "Create a bastion and NAT instance in subnet-258bc44d, and add a route from rtb- 238bc44b to the NAT instance.",
        "correct": true
      },
      {
        "text": "Add a route from rtb-238bc44b to igw-2d8bc445 and add a bastion and NAT instance within subnet-248bc44c.",
        "correct": false
      },
      {
        "text": "Create a bastion and NAT instance in subnet-248bc44c, and add a route from rtb- 238bc44b to subnet-258bc44d.",
        "correct": false
      },
      {
        "text": "Create a bastion and NAT instance in subnet-258bc44d, add a route from rtb-238bc44b to lgw- 2d8bc445, and a new NACL that allows access between subnet-258bc44d and subnet -248bc44c.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "After deciding that EMR will be useful in analysing vast amounts of data for a gaming website that you are architecting you have just deployed an Amazon EMR Cluster and wish to monitor the cluster performance. Which of the following tools cannot be used to monitor the cluster performance?",
    "options": [
      {
        "text": "Kinesis.",
        "correct": true
      },
      {
        "text": "Ganglia.",
        "correct": false
      },
      {
        "text": "CloudWatch Metrics.",
        "correct": false
      },
      {
        "text": "Hadoop Web Interfaces.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A/An [...] is the concept of allowing (or disallowing) an entity such as a user, group, or role some type of access to one or more resources.",
    "options": [
      {
        "text": "user.",
        "correct": false
      },
      {
        "text": "AWS Account.",
        "correct": true
      },
      {
        "text": "resource.",
        "correct": false
      },
      {
        "text": "permission.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are running a successful multitier web application on AWS and your marketing department has asked you to add a reporting tier to the application. The reporting tier will aggregate and publish status reports every 30 minutes from user-generated information that is being stored in your web application s database. You are currently running a Multi-AZ RDS MySQL instance for the database tier. You also have implemented Elasticache as a database caching layer between the application tier and database tier. Please select the answer that will allow you to successful ly implement the reporting tier with as little impact as possible to your database.",
    "options": [
      {
        "text": "Continually send transaction logs from your master database to an S3 bucket and generate the reports off the S3 bucket using S3 byte range requests.",
        "correct": false
      },
      {
        "text": "Generate the reports by querying the synchronously replicated standby RDS MySQL instance maintained through Multi-AZ.",
        "correct": false
      },
      {
        "text": "Launch a RDS Read Replica connected to your Multi-AZ master database and generate reports by querying the Read Replica.",
        "correct": true
      },
      {
        "text": "Generate the reports by querying the ElastiCache database caching tier.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Can I delete a snapshot of the root device of an EBS volume used by a registered AMI?",
    "options": [
      {
        "text": "Only via API.",
        "correct": false
      },
      {
        "text": "Only via Console.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "MySQL installations default to port [...].",
    "options": [
      {
        "text": "3306.",
        "correct": true
      },
      {
        "text": "443.",
        "correct": false
      },
      {
        "text": "80.",
        "correct": false
      },
      {
        "text": "1158.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "In the 'Detailed ' monitoring data available for your Amazon EBS volumes, Provisioned IOPS volumes automatically send [...] minute metrics to Amazon CloudWatch.",
    "options": [
      {
        "text": "5.",
        "correct": false
      },
      {
        "text": "2.",
        "correct": false
      },
      {
        "text": "1.",
        "correct": true
      },
      {
        "text": "3.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A user has deployed an application on his private cloud. The user is using his own monitoring tool. He wants to configure it so that whenever there is an error, the monitoring tool will notify him via SMS. Which of the below mentioned AWS services will help in this scenario?",
    "options": [
      {
        "text": "AWS SES.",
        "correct": false
      },
      {
        "text": "AWS SNS.",
        "correct": true
      },
      {
        "text": "None because the user infrastructure is in the private cloud.",
        "correct": false
      },
      {
        "text": "AWS SMS.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What does Amazon Route 53 provide?",
    "options": [
      {
        "text": "A global Content Delivery Network.",
        "correct": false
      },
      {
        "text": "None of these.",
        "correct": false
      },
      {
        "text": "A scalable Domain Name System.",
        "correct": true
      },
      {
        "text": "An SSH endpoint for Amazon EC2.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "The AWS CloudHSM service defines a resource known as a high-availability (HA) [...], which is a virtual partition that represents a group of partitions, typically distributed between several physical HSMs for high-availability.",
    "options": [
      {
        "text": "proxy group.",
        "correct": false
      },
      {
        "text": "partition group.",
        "correct": true
      },
      {
        "text": "functional group.",
        "correct": false
      },
      {
        "text": "relational group.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "In Amazon EC2, partial instance-hours are billed [...].",
    "options": [
      {
        "text": "per second used in the hour.",
        "correct": false
      },
      {
        "text": "per minute used.",
        "correct": false
      },
      {
        "text": "by combining partial segments into full hours.",
        "correct": false
      },
      {
        "text": "as full hours.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "In Amazon EC2, what is the limit of Reserved Instances per Availability Zone each month?",
    "options": [
      {
        "text": "5.",
        "correct": false
      },
      {
        "text": "20.",
        "correct": true
      },
      {
        "text": "50.",
        "correct": false
      },
      {
        "text": "10.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "True or False: When using IAM to control access to your RDS resources, the key names that can be used are case sensitive. For example, aws: CurrentTime is NOT equivalent to AWS: currenttime.",
    "options": [
      {
        "text": "True.",
        "correct": false
      },
      {
        "text": "False.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You need to create a JSON-formatted text file for AWS CloudFormation. This is your first template and the only thing you know is that the templates include several major sections but there is only one that is required for it to work. What is the only section required?",
    "options": [
      {
        "text": "Mappings.",
        "correct": false
      },
      {
        "text": "Outputs.",
        "correct": false
      },
      {
        "text": "Resources.",
        "correct": true
      },
      {
        "text": "Conditions.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user wants to use an EBS-backed Amazon EC2 instance for a temporary job. Based on the input data, the job is most likely to finish within a week. Which of the following steps should be followed to terminate the instance automatically once the job is finished?",
    "options": [
      {
        "text": "Configure the EC2 instance with a stop instance to terminate it.",
        "correct": false
      },
      {
        "text": "Configure the EC2 instance with ELB to terminate the instance when it remains idle.",
        "correct": false
      },
      {
        "text": "Configure the Cloud Watch alarm on the instance that should perform the termination action once the instance is idle.",
        "correct": true
      },
      {
        "text": "Configure the Auto Scaling schedule activity that terminates the instance after 7 days.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are building an automated transcription service in which Amazon EC2 worker instances process an uploaded audio file and generate a text file. You must store both of these files in the same durable storage until the text file is retrieved. You do not know what the storage capacity requirements are. Which storage option is both cost-efficient and scalable?",
    "options": [
      {
        "text": "Multiple Amazon EBS volume with snapshots.",
        "correct": false
      },
      {
        "text": "A single Amazon Glacier vault.",
        "correct": false
      },
      {
        "text": "A single Amazon S3 bucket.",
        "correct": true
      },
      {
        "text": "Multiple instance stores.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Your company has recently extended its datacenter into a VPC on AWS to add burst computing capacity as needed Members of your Network Operations Center need to be able to go to the AWSManagement Console and administer Amazon EC2 instances as necessary You don't want to create new IAM users for each NOC member and make those users sign in again to the AWS Management Console Which option below will meet the needs for your NOC members?",
    "options": [
      {
        "text": "Use OAuth 2 0 to retrieve temporary AWS security credentials to enable your NOC members to sign in to the AWS Management Console.",
        "correct": false
      },
      {
        "text": "Use web Identity Federation to retrieve AWS temporary security credentials to enable your NOC members to sign in to the AWS Management Console.",
        "correct": false
      },
      {
        "text": "Use your on-premises SAML 2.0-compliant identity provider (IOP) to grant the NOC members federated access to the AWS Management Console via the AWS sing le sign-on (550) endpoint.",
        "correct": false
      },
      {
        "text": "Use your on-premises SAML2.0-compliam identity provider (IOP) to retrieve temporary security credentials to enable NOC members to sign in to the AWS Management Console.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have just set up your first Elastic Load Balancer (ELB) but it does not seem to be configured properly. You discover that before you start using ELB, you have to configure the listeners for your load balancer. Which protocols does ELB use to support the load balancing of applications?",
    "options": [
      {
        "text": "HTTP and HTTPS.",
        "correct": false
      },
      {
        "text": "HTTP, HTTPS, TCP, SSL and SSH.",
        "correct": false
      },
      {
        "text": "HTTP, HTTPS, TCP, and SSL.",
        "correct": true
      },
      {
        "text": "HTTP, HTTPS, TCP, SSL and SFTP.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A t2.medium EC2 instance type must be launched with what type of Amazon Machine Image (AMI)?",
    "options": [
      {
        "text": "An Instance store Hardware Virtual Machine AMI.",
        "correct": false
      },
      {
        "text": "An Instance store Paravirtual AMI.",
        "correct": false
      },
      {
        "text": "An Amazon EBS-backed Hardware Virtual Machine AMI.",
        "correct": true
      },
      {
        "text": "An Amazon EBS-backed Paravirtual AMI.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user has created a subnet in VPC and launched an EC2 instance within it. The user has not selected the option to assign the IP address while launching the instance. The user has 3 elastic IPs and is trying to assign one of the Elastic IPs to the VPC instance from the console. The console does not show any instance in the IP assignment screen. What is a possible reason that the instance is unavailable in the assigned IP console?",
    "options": [
      {
        "text": "The IP address may be attached to one of the instances.",
        "correct": false
      },
      {
        "text": "The IP address belongs to a different zone than the subnet zone.",
        "correct": false
      },
      {
        "text": "The user has not created an internet gateway.",
        "correct": false
      },
      {
        "text": "The IP addresses belong to EC2 Classic; so they cannot be assigned to VPC.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Will I be alerted when automatic fail over occurs?",
    "options": [
      {
        "text": "Only if SNS configured.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "Only if Cloud watch configured.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Amazon EC2 provides a [...]. It is an HTTP or HTTPS request that uses the HTTP verbs GET or POST.",
    "options": [
      {
        "text": "web database.",
        "correct": false
      },
      {
        "text": ".NET framework.",
        "correct": false
      },
      {
        "text": "Query API.",
        "correct": true
      },
      {
        "text": "C library.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following requires a custom Cloud Watch metric to monitor?",
    "options": [
      {
        "text": "Memory Utilization of an EC2 instance.",
        "correct": false
      },
      {
        "text": "CPU Utilization of an EC2 instance.",
        "correct": false
      },
      {
        "text": "Disk usage activity of an EC2 instance.",
        "correct": true
      },
      {
        "text": "Data transfer of an EC2 instance.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "An International company has deployed a multi-tier web application that relies on DynamoDB in a single region. For regulatory reasons they need disaster recovery capability in a separate region with a Recovery Time Objective of 2 hours and a Recovery Point Objective of 24 hours. They should synchronize their data on a regular basis and be able to provision the web application rapidly using CloudFormation. The objective is to minimize changes to the existing web application, control the throughput of DynamoDB used for the synchronization of data and synchronize only the modified elements. Which design would you choose to meet these requirements?",
    "options": [
      {
        "text": "Use AWS data Pipeline to schedule a DynamoDB cross region copy once a day. Create a 'Last updated' attribute in your DynamoDB table that would represent the timestamp of the last update and use it as a filter.",
        "correct": true
      },
      {
        "text": "Use EMR and write a custom script to retrieve data from DynamoDB in the current region using a SCAN operation and push it to DynamoDB in the second region.",
        "correct": false
      },
      {
        "text": "Use AWS data Pipeline to schedule an export of the DynamoDB table to S3 in the current region once a day, then schedule another task immediately after it that will import data from S3 to DynamoDB in the other region.",
        "correct": false
      },
      {
        "text": "Send also each item into an SQS queue in the second region; use an auto-scaling group behind the SQS queue to replay the write in the second region.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "An Elastic IP address (EIP) is a static IP address designed for dynamic cloud computing. With an EIP, you can mask the failure of an instance or software by rapidly remapping the address to another instance in your account. Your EIP is associated with your AWS account, not a particular EC2 instance, and it remains associated with your account until you choose to explicitly release it. By default how many EIPs is each AWS account limited to on a per region basis?",
    "options": [
      {
        "text": "1.",
        "correct": false
      },
      {
        "text": "5.",
        "correct": true
      },
      {
        "text": "Unlimited.",
        "correct": false
      },
      {
        "text": "10.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Which Amazon Storage behaves like raw, unformatted, external block devices that you can attach to your instances?",
    "options": [
      {
        "text": "None of these.",
        "correct": false
      },
      {
        "text": "Amazon Instance Storage",
        "correct": false
      },
      {
        "text": "Amazon EBS",
        "correct": true
      },
      {
        "text": "All of these.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You currently operate a web application in the AWS US-East region. The application runs on an autoscaled layer of EC2 instances and an RDS Multi-AZ database. Your IT security compliance officer has tasked you to develop a reliable and durable logging solution to track changes made to your EC2, IAM, and RDS resources. The solution must ensure the integrity and confidentiality of your log data. Which of these solutions would you recommend?",
    "options": [
      {
        "text": "Create a new CloudTrail trail with one new S3 bucket to store the logs and with the global services option selected. Use IAM roles, S3 bucket policies, and Multi Factor Authentication (MFA) Delete on the S3 bucket that stores your logs.",
        "correct": true
      },
      {
        "text": "Create a new CloudTrail with one new S3 bucket to store the logs. Configure SNS to send log file delivery notifications to your management system. Use IAM roles and S3 bucket policies on the S3 bucket that stores your logs.",
        "correct": false
      },
      {
        "text": "Create a new CloudTrail trail with an existing S3 bucket to store the logs and with the global services option selected. Use S3 ACLs and Multi Factor Authentication (MFA) Delete on the S3 bucket that stores your logs.",
        "correct": false
      },
      {
        "text": "Create three new CloudTrail trails with three new S3 buckets to store the logs: one for the AWS Management console, one for AWS SDKs, and one for command line tools. Use IAM roles and S3 bucket policies on the S3 buckets that store your logs.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Does DynamoDB support in-place atomic updates?",
    "options": [
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "It does support in-place non-atomic updates.",
        "correct": false
      },
      {
        "text": "It is not defined.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following is true of Amazon EC2 security group?",
    "options": [
      {
        "text": "You can modify the outbound rules for EC2-Classic.",
        "correct": false
      },
      {
        "text": "You can modify the rules for a security group only if the security group controls the traffic for just one instance.",
        "correct": false
      },
      {
        "text": "You can modify the rules for a security group only when a new instance is created.",
        "correct": false
      },
      {
        "text": "You can modify the rules for a security group at any time.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You need to set up security for your VPC and you know that Amazon VPC provides two features that you can use to increase security for your VPC: security groups and network access control lists (ACLs). You have already looked into security groups and you are now trying to understand ACLs. Which statement below is incorrect in relation to ACLs?",
    "options": [
      {
        "text": "Supports allow rules and deny rules.",
        "correct": false
      },
      {
        "text": "Is stateful: Return traffic is automatically allowed, regardless of any rules.",
        "correct": true
      },
      {
        "text": "Processes rules in number order when deciding whether to allow traffic.",
        "correct": false
      },
      {
        "text": "Operates at the subnet level (second layer of defense).",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A user is trying to launch a similar EC2 instance from an existing instance with the option 'Launch More like this'. The AMI of the selected instance is deleted. What will happen in this case?",
    "options": [
      {
        "text": "AWS does not need an AMI for the 'Launch more like this' option.",
        "correct": false
      },
      {
        "text": "AWS will launch the instance but will not create a new AMI.",
        "correct": false
      },
      {
        "text": "AWS will create a new AMI and launch the instance.",
        "correct": false
      },
      {
        "text": "AWS will throw an error saying that the AMI is deregistered.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "True or False: When you use the AWS Management Console to delete an IAM user, IAM also deletes any signing certificates and any access keys belonging to the user.",
    "options": [
      {
        "text": "False.",
        "correct": false
      },
      {
        "text": "This is configurable.",
        "correct": false
      },
      {
        "text": "True.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are working with a customer who is using Chef configuration management in their data center. Which service is designed to let the customer leverage existing Chef recipes in AWS?",
    "options": [
      {
        "text": "Amazon Simple Workflow Service.",
        "correct": false
      },
      {
        "text": "AWS Elastic Beanstalk.",
        "correct": false
      },
      {
        "text": "AWS CloudFormation.",
        "correct": false
      },
      {
        "text": "AWS OpsWorks.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Does Amazon RDS for SQL Server currently support importing data into the msdb database?",
    "options": [
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "How can an EBS volume that is currently attached to an EC2 instance be migrated from one Availability Zone to another?",
    "options": [
      {
        "text": "Detach the volume and attach it to another EC2 instance in the other AZ.",
        "correct": false
      },
      {
        "text": "Simply create a new volume in the other AZ and specify the original volume as the source.",
        "correct": false
      },
      {
        "text": "Create a snapshot of the volume, and create a new volume from the snapshot in the other AZ.",
        "correct": true
      },
      {
        "text": "Detach the volume, then use the ec2-migrate-voiume command to move it to another AZ.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Having set up a website to automatically be redirected to a backup website if it fails, you realize that there are different types of failovers that are possible. You need all your resources to be available the majority of the time. Using Amazon Route 53 which configuration would best suit this requirement?",
    "options": [
      {
        "text": "Active-active failover.",
        "correct": true
      },
      {
        "text": "None. Route 53 can't failover.",
        "correct": false
      },
      {
        "text": "Active-passive failover.",
        "correct": false
      },
      {
        "text": "Active-active-passive and other mixed configurations.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A client application requires operating system privileges on a relational database server. What is an appropriate configuration for a highly available database architecture?",
    "options": [
      {
        "text": "A standalone Amazon EC2 instance.",
        "correct": false
      },
      {
        "text": "Amazon RDS in a Multi-AZ configuration.",
        "correct": false
      },
      {
        "text": "Amazon EC2 instances in a replication configuration utilizing a single Availability Zone.",
        "correct": false
      },
      {
        "text": "Amazon EC2 instances in a replication configuration utilizing two different Availability Zones.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Is decreasing the storage size of a DB Instance permitted?",
    "options": [
      {
        "text": "Depends on the ROMS used.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Can you encrypt EBS volumes?",
    "options": [
      {
        "text": "Yes, you can enable encryption when you create a new EBS volume using the AWS Management Console, API, or CLI.",
        "correct": true
      },
      {
        "text": "No, you should use a third-party software to perform raw block-level encryption of an EBS volume.",
        "correct": false
      },
      {
        "text": "Yes, but you must use a third-party API for encrypting data before it's loaded on EBS.",
        "correct": false
      },
      {
        "text": "Yes, you can encrypt with the special 'ebs_encrypt' command through Amazon APIs.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You must assign each server to at least [...] security group.",
    "options": [
      {
        "text": "3.",
        "correct": false
      },
      {
        "text": "2.",
        "correct": false
      },
      {
        "text": "4.",
        "correct": false
      },
      {
        "text": "1.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Is the encryption of connections between my application and my DB Instance using SSL for the MySQL server engines available?",
    "options": [
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "Only in VPC.",
        "correct": false
      },
      {
        "text": "Only in certain regions.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Your manager has come to you saying that he is very confused about the bills he is receiving from AWS as he is getting different bills for every user and needs you to look into making it more understandable. Which of the following would be the best solution to meet his request?",
    "options": [
      {
        "text": "AWS Billing Aggregation.",
        "correct": false
      },
      {
        "text": "Consolidated Billing.",
        "correct": true
      },
      {
        "text": "Deferred Billing.",
        "correct": false
      },
      {
        "text": "Aggregated Billing.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Regarding Amazon Route 53, if your application is running on Amazon EC2 instances in two or more Amazon EC2 regions and if you have more than one Amazon EC2 instance in one or more regions, you can use [...] to route traffic to the correct region and then use [...] route traffic to instances within the region, based on probabilities that you specify.",
    "options": [
      {
        "text": "weighted-based routing; alias resource record sets.",
        "correct": false
      },
      {
        "text": "latency-based routing; weighted resource record sets.",
        "correct": true
      },
      {
        "text": "weighted-based routing; weighted resource record sets.",
        "correct": false
      },
      {
        "text": "latency-based routing; alias resource record sets.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "If I scale the storage capacity provisioned to my DB Instance by mid of a billing month, how will I be charged?",
    "options": [
      {
        "text": "You will be charged for the highest storage capacity you have used.",
        "correct": false
      },
      {
        "text": "On a proration basis.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "When using the following AWS services, which should be implemented in multiple Availability Zones for high availability solutions? (Choose 2 answers)",
    "options": [
      {
        "text": "Amazon Dynamo DB.",
        "correct": false
      },
      {
        "text": "Amazon Elastic Compute Cloud (EC2).",
        "correct": true
      },
      {
        "text": "Amazon Elastic Load Balancing.",
        "correct": true
      },
      {
        "text": "Amazon Simple Notification Service (SNS).",
        "correct": false
      },
      {
        "text": "Amazon Simple Storage Service (S3).",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A customer is hosting their company website on a cluster of web servers that are behind a public facing load balancer. The customer also uses Amazon Route 53 to manage their public DNS. How should the customer configure the DNS zone apex record to point to the load balancer?",
    "options": [
      {
        "text": "Create an A record pointing to the IP address of the load balancer.",
        "correct": false
      },
      {
        "text": "Create a CNAME record pointing to the load balancer DNS name.",
        "correct": false
      },
      {
        "text": "Create a CNAME record aliased to the load balancer DNS name.",
        "correct": true
      },
      {
        "text": "Create an A record aliased to the load balancer DNS name.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "True or False: REST or Query requests are HTTP or HTTPS requests that use an HTTP verb (such as GET or POST) and a parameter named Action or Operation that specifies the API you are calling.",
    "options": [
      {
        "text": "True.",
        "correct": false
      },
      {
        "text": "False.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following features ensures even distribution of traffic to Amazon EC2 instances in multiple Availability Zones registered with a load balancer?",
    "options": [
      {
        "text": "Elastic Load Balancing request routing.",
        "correct": true
      },
      {
        "text": "An Amazon Route 53 weighted routing policy.",
        "correct": false
      },
      {
        "text": "Elastic Load Balancing cross-zone load balancing.",
        "correct": false
      },
      {
        "text": "An Amazon Route 53 latency routing policy.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Groups can't [...].",
    "options": [
      {
        "text": "be nested more than 3 levels.",
        "correct": false
      },
      {
        "text": "be nested at all.",
        "correct": true
      },
      {
        "text": "be nested more than 4 levels.",
        "correct": false
      },
      {
        "text": "be nested more than 2 levels.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have been using T2 instances as your CPU requirements have not been that intensive. However you now start to think about larger instance types and start looking at M1 and M3 instances. You are a little confused as to the differences between them as they both seem to have the same ratio of CPU and memory. Which statement below is incorrect as to why you would use one over the other?",
    "options": [
      {
        "text": "M3 instances are less expensive than M1 instances.",
        "correct": false
      },
      {
        "text": "M3 instances are configured with more swap memory than M1 instances.",
        "correct": true
      },
      {
        "text": "M3 instances provide better, more consistent performance that M1 instances for most use-cases.",
        "correct": false
      },
      {
        "text": "M3 instances also offer SSD-based instance storage that delivers higher I/O performance.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Do the system resources on the Micro instance meet the recommended configuration for Oracle?",
    "options": [
      {
        "text": "Yes, completely.",
        "correct": false
      },
      {
        "text": "Yes, but only for certain situations.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which of the following are true regarding AWS CloudTrail? (Choose 3 answers)",
    "options": [
      {
        "text": "CloudTrail is enabled globally.",
        "correct": false
      },
      {
        "text": "CloudTrail is enabled by default.",
        "correct": false
      },
      {
        "text": "CloudTrail is enabled on a per-region basis.",
        "correct": true
      },
      {
        "text": "CloudTrail is enabled on a per-service basis.",
        "correct": true
      },
      {
        "text": "Logs can be delivered to a single Amazon S3 bucket for aggregation.",
        "correct": true
      },
      {
        "text": "CloudTrail is enabled for all available services within a region.",
        "correct": false
      },
      {
        "text": "Logs can only be processed and delivered to the region in which they are generated.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "If you're unable to connect via SSH to your EC2 instance, which of the following should you check and possibly correct to restore connectivity?",
    "options": [
      {
        "text": "Adjust Security Group to permit egress traffic over TCP port 443 from your IP.",
        "correct": false
      },
      {
        "text": "Configure the JAM role to permit changes to security group settings.",
        "correct": false
      },
      {
        "text": "Modify the instance security group to allow ingress of ICMP packets from your IP.",
        "correct": false
      },
      {
        "text": "Adjust the instance's Security Group to permit ingress traffic over port 22 from your IP.",
        "correct": true
      },
      {
        "text": "Apply the most recently released Operating System security patches.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A major finance organisation has engaged your company to set up a large data mining application. Using AWS you decide the best service for this is Amazon Elastic MapReduce (EMR) which you know uses Hadoop. Which of the following statements best describes Hadoop?",
    "options": [
      {
        "text": "Hadoop is 3rd Party software which can be installed using AMI.",
        "correct": false
      },
      {
        "text": "Hadoop is an open source python web framework.",
        "correct": false
      },
      {
        "text": "Hadoop is an open source Java software framework.",
        "correct": true
      },
      {
        "text": "Hadoop is an open source javascript framework.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A customer has established an AWS Direct Connect connection to AWS. The link is up and routes are being advertised from the customer's end, however the customer is unable to connect from EC2 instances inside its VPC to servers residing in its datacenter. Which of the following options provide a viable solution to remedy this situation? (Choose 2 answers)",
    "options": [
      {
        "text": "Add a route to the route table with an IPsec VPN connection as the target.",
        "correct": false
      },
      {
        "text": "Enable route propagation to the virtual pinnate gateway (VGW).",
        "correct": true
      },
      {
        "text": "Enable route propagation to the customer gateway (CGW).",
        "correct": false
      },
      {
        "text": "Modify the route table of all Instances using the 'route' command.",
        "correct": false
      },
      {
        "text": "Modify the Instances VPC subnet route table by adding a route back to the customer's on-premises environment.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "While creating a network in the VPC, which of the following is true of a NAT device?",
    "options": [
      {
        "text": "You have to administer the NAT Gateway Service provided by AW",
        "correct": false
      },
      {
        "text": "You can choose to use any of the three kinds of NAT devices offered by AWS for special purposes.",
        "correct": true
      },
      {
        "text": "You can use a NAT device to enable instances in a private subnet to connect to the Internet.",
        "correct": false
      },
      {
        "text": "You are recommended to use AWS NAT instances over NAT gateways, as the instances provide better availability and bandwidth.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following statements is NOT true about using Elastic IP Address (EIP) in EC2-Classic and EC2-VPC platforms?",
    "options": [
      {
        "text": "In the EC2-VPC platform, the Elastic IP Address (EIP) does not remain associated with the instance when you stop it.",
        "correct": true
      },
      {
        "text": "In the EC2-Classic platform, stopping the instance disassociates the Elastic IP Address (EIP) from it.",
        "correct": false
      },
      {
        "text": "In the EC2-VPC platform, if you have attached a second network interface to an instance, when you disassociate the Elastic IP Address (EIP) from that instance, a new public IP address is not assigned to the instance automatically; you'll have to associate an EIP with it manually.",
        "correct": false
      },
      {
        "text": "In the EC2-Classic platform, if you disassociate an Elastic IP Address (EIP) from the instance, the instance is automatically assigned a new public IP address within a few minutes.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user has hosted an application on EC2 instances. The EC2 instances are configured with ELB and Auto Scaling. The application server session time out is 2 hours. The user wants to configure connection draining to ensure that all in-flight requests are supported by ELB even though the instance is being deregistered. What time out period should the user specify for connection draining?",
    "options": [
      {
        "text": "1 hour.",
        "correct": true
      },
      {
        "text": "30 minutes.",
        "correct": false
      },
      {
        "text": "5 minutes.",
        "correct": false
      },
      {
        "text": "2 hours.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What does the following command do with respect to the Amazon EC2 security groups? ec2-create-group CreateSecurityGroup",
    "options": [
      {
        "text": "Groups the user created security groups in to a new group for easy access.",
        "correct": false
      },
      {
        "text": "Creates a new security group for use with your account.",
        "correct": true
      },
      {
        "text": "Creates a new group inside the security group.",
        "correct": false
      },
      {
        "text": "Creates a new rule inside the security group.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are in the process of moving your friend's WordPress site onto AWS to try and save him some money, and you have told him that he should probably also move his domain name. He asks why he can't leave his domain name where it is and just have his infrastructure on AWS. What would be an incorrect response to his question?",
    "options": [
      {
        "text": "Route 53 offers low query latency for your end users.",
        "correct": false
      },
      {
        "text": "Route 53 is designed to automatically answer queries from the optimal location depending on network conditions.",
        "correct": false
      },
      {
        "text": "The globally distributed nature of AWS's DNS servers helps ensure a consistent ability to route your end users to your application.",
        "correct": false
      },
      {
        "text": "Route 53 supports Domain Name System Security Extensions (DNSSEC).",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following are characteristics of a reserved instance? (Choose 3 answers)",
    "options": [
      {
        "text": "It can be migrated across Availability Zones.",
        "correct": true
      },
      {
        "text": "It is specific to an Amazon Machine Image (AMI).",
        "correct": false
      },
      {
        "text": "It can be applied to instances launched by Auto Scaling.",
        "correct": false
      },
      {
        "text": "It is specific to an instance Type.",
        "correct": true
      },
      {
        "text": "It can be used to lower Total Cost of Ownership (TCO) of a system.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A user has defined an AutoScaling termination policy to first delete the instance with the nearest billing hour. AutoScaling has launched 3 instances in the US-East-1A region and 2 instances in the US-East-1B region. One of the instances in the US-East-1B region is running nearest to the billing hour. Which instance will AutoScaling terminate first while executing the termination action?",
    "options": [
      {
        "text": "Random Instance from US-East-1A.",
        "correct": false
      },
      {
        "text": "Instance with the nearest billing hour in US-East-1B.",
        "correct": false
      },
      {
        "text": "Instance with the nearest billing hour in US-East-1A.",
        "correct": true
      },
      {
        "text": "Random instance from US-East-1B.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have an environment that consists of a public subnet using Amazon VPC and 3 instances that are running in this subnet. These three instances can successfully communicate with other hosts on the Internet. You launch a fourth instance in the same subnet, using the same AMI and security group configuration you used for the others, but find that this instance cannot be accessed from the internet. What should you do to enable Internet access?",
    "options": [
      {
        "text": "Deploy a NAT instance into the public subnet.",
        "correct": false
      },
      {
        "text": "Assign an Elastic IP address to the fourth instance.",
        "correct": true
      },
      {
        "text": "Configure a publically routable IP Address in the host OS of the fourth instance.",
        "correct": false
      },
      {
        "text": "Modify the routing table for the public subnet.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What does the 'Server Side Encryption' option on Amazon S3 provide?",
    "options": [
      {
        "text": "It provides an encrypted virtual disk in the Cloud.",
        "correct": true
      },
      {
        "text": "It doesn't exist for Amazon S3, but only for Amazon EC2.",
        "correct": false
      },
      {
        "text": "It encrypts the files that you send to Amazon S3, on the server side.",
        "correct": false
      },
      {
        "text": "It allows to upload fi les using an SSL endpoint, for a secure transfer.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What is a placement group?",
    "options": [
      {
        "text": "A collection of Auto Scaling groups in the same region.",
        "correct": false
      },
      {
        "text": "A feature that enables EC2 instances to interact with each other via high bandwidth, low latency connections.",
        "correct": true
      },
      {
        "text": "A collection of authorized CloudFront edge locations for a distribution.",
        "correct": false
      },
      {
        "text": "A collection of Elastic Load Balancers in the same Region or Availability Zone.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "You are checking the workload on some of your General Purpose (SSD) and Provisioned IOPS (SSD) volumes and it seems that the I/O latency is higher than you require. You should probably check the [...] to make sure that your application is not trying to drive more IOPS than you have provisioned.",
    "options": [
      {
        "text": "amount of IOPS that are available.",
        "correct": false
      },
      {
        "text": "acknowledgement from the storage subsystem.",
        "correct": false
      },
      {
        "text": "average queue length.",
        "correct": true
      },
      {
        "text": "time it takes for the I/O operation to complete.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Within the IAM service a GROUP is regarded as a:",
    "options": [
      {
        "text": "A collection of AWS accounts.",
        "correct": false
      },
      {
        "text": "It's the group of EC2 machines that gain t he permissions specified in the GROUP.",
        "correct": false
      },
      {
        "text": "There's no GROUP in IAM, but only USERS and RESOURCES.",
        "correct": false
      },
      {
        "text": "A collection of users.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Doug has created a VPC with CIDR 10.201.0.0/16 in his AWS account. In this VPC he has created a public subnet with CIDR block 10.201.31.0/24. While launching a new EC2 from the console, he is not able to assign the private IP address 10.201.31.6 to this instance. Which is the most likely reason for this issue?",
    "options": [
      {
        "text": "Private IP address 10.201.31.6 is blocked via ACLs in Amazon infrastructure as a part of platform security.",
        "correct": false
      },
      {
        "text": "Private address IP 10.201.31.6 is currently assigned to another interface.",
        "correct": true
      },
      {
        "text": "Private IP address 10.201.31.6 is not part of the associated subnet's IP address range.",
        "correct": false
      },
      {
        "text": "Private IP address 10.201.31.6 is reserved by Amazon for IP networking purposes.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A user is planning to make a mobile game which can be played online or offline and will be hosted on EC2. The user wants to ensure that if someone breaks the highest score or they achieve some milestone they can inform all their colleagues through email. Which of the below mentioned AWS services helps achieve this goal?",
    "options": [
      {
        "text": "AWS Simple Workflow Service.",
        "correct": false
      },
      {
        "text": "AWS Simple Email Service.",
        "correct": true
      },
      {
        "text": "Amazon Cognito.",
        "correct": false
      },
      {
        "text": "AWS Simple Queue Service.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Is creating a Read Replica of another Read Replica supported?",
    "options": [
      {
        "text": "Only in VPC.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "Only in certain regions.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Which of the following is NOT a characteristic of Amazon Elastic Compute Cloud (Amazon EC2)?",
    "options": [
      {
        "text": "It can be used to launch as many or as few virtual servers as you need.",
        "correct": false
      },
      {
        "text": "It increases the need to forecast traffic by providing dynamic IP addresses for static cloud computing.",
        "correct": true
      },
      {
        "text": "It eliminates your need to invest in hardware up front, so you can develop and deploy applications faster.",
        "correct": false
      },
      {
        "text": "It offers scalable computing capacity in the Amazon Web Services (AWS) cloud.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A user has launched one EC2 instance in the US East region and one in the US West region. The user has launched an RDS instance in the US East region. How can the user configure access from both the EC2 instances to RDS?",
    "options": [
      {
        "text": "It is not possible to access RDS of the US East region from the US West region.",
        "correct": false
      },
      {
        "text": "Configure the US West region's security group to allow a request from the US East region's instance and configure the RDS security group's ingress rule for the US East EC2 group.",
        "correct": false
      },
      {
        "text": "Configure the security group of the US East region to allow traffic from the US West region's instance and configure the RDS security group's ingress rule for the US East EC2 group.",
        "correct": true
      },
      {
        "text": "Configure the security group of both instances in the ingress rule of the RDS security group.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What happens to the I/O operations while you take a database snapshot?",
    "options": [
      {
        "text": "I/O operations to the database are suspended for an hour while the backup is in progress.",
        "correct": false
      },
      {
        "text": "I/O operations to the database are sent to a Replica (if available) for a few minutes while the backup is in progress.",
        "correct": false
      },
      {
        "text": "I/O operations will be functioning normally.",
        "correct": false
      },
      {
        "text": "I/O operations to the database are suspended for a few minutes while the backup is in progress.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "When an EC2 EBS-backed (EBS root) instance is stopped, what happens to the data on any ephemeral store volumes?",
    "options": [
      {
        "text": "Data is automatically saved in an EBS volume.",
        "correct": false
      },
      {
        "text": "Data is unavailable until the instance is restarted.",
        "correct": true
      },
      {
        "text": "Data will be deleted and will no longer be accessible.",
        "correct": false
      },
      {
        "text": "Data is automatically saved as an EBS snapshot.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "[...] is a durable, block-level storage volume that you can attach to a single, running Amazon EC2 instance.",
    "options": [
      {
        "text": "Amazon S3.",
        "correct": false
      },
      {
        "text": "Amazon EBS.",
        "correct": true
      },
      {
        "text": "None of these.",
        "correct": false
      },
      {
        "text": "All of these.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A favored client needs you to quickly deploy a database that is a relational database service with minimal administration as he wants to spend the least amount of time administering it. Which database would be the best option?",
    "options": [
      {
        "text": "Amazon SimpleDB.",
        "correct": false
      },
      {
        "text": "Your choice of relational AMIs on Amazon EC2 and EB.",
        "correct": false
      },
      {
        "text": "Amazon RDS.",
        "correct": true
      },
      {
        "text": "Amazon Redshift.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You have a number of image files to encode. In an Amazon SQS worker queue, you create an Amazon SQS message for each file specifying the command (jpeg-encode) and the location of the file in Amazon S3. Which of the following statements best describes the functionality of Amazon SQS?",
    "options": [
      {
        "text": "Amazon SQS is a distributed queuing system that is optimized for horizontal scalability, not for single-threaded sending or receiving speeds.",
        "correct": true
      },
      {
        "text": "Amazon SQS is for single-threaded sending or receiving speeds.",
        "correct": false
      },
      {
        "text": "Amazon SQS is a non-distributed queuing system.",
        "correct": false
      },
      {
        "text": "Amazon SQS is a distributed queuing system that is optimized for vertical scalability and for single-threaded sending or receiving speeds.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "While creating an Amazon RDS DB, your first task is to set up a DB [...] that controls what IP addresses or EC2 instances have access to your DB Instance.",
    "options": [
      {
        "text": "Security Pool.",
        "correct": false
      },
      {
        "text": "Secure Zone.",
        "correct": false
      },
      {
        "text": "Security Token Pool.",
        "correct": false
      },
      {
        "text": "Security Group.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "After launching an instance that you intend to serve as a NAT (Network Address Translation) device in a public subnet you modify your route tables to have the NAT device be the target of internet bound traffic of your private subnet. When you try and make an outbound connection to the internet from an instance in the private subnet, you are not successful. Which of the following steps could resolve the issue?",
    "options": [
      {
        "text": "Disabling the Source/Destination Check attribute on the NAT instance.",
        "correct": true
      },
      {
        "text": "Attaching an Elastic IP address to the instance in the private subnet.",
        "correct": false
      },
      {
        "text": "Attaching a second Elastic Network Interface (EN I) to the NAT instance, and placing it in the private subnet.",
        "correct": false
      },
      {
        "text": "Attaching a second Elastic Network Interface (ENI) to the instance in the private subnet, and placing it in the public subnet.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which of the following would you use to list your AWS Import/Export jobs?",
    "options": [
      {
        "text": "Amazon RDS.",
        "correct": false
      },
      {
        "text": "AWS Import/Export Web Service Tool.",
        "correct": false
      },
      {
        "text": "Amazon S3 REST API.",
        "correct": true
      },
      {
        "text": "AWS Elastic Beanstalk.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Company B is launching a new game app for mobile devices. Users will log into the game using their existing social media account to streamline data capture. Company B would like to directly save player data and scoring information from the mobile app to a DynamoDB table named Score Data. When a user saves their game, the progress data will be stored to the Game State S3 bucket. What is the best approach for storing data to DynamoDB and S3?",
    "options": [
      {
        "text": "Use an EC2 Instance that is launched with an EC2 role providing access to the Score Data DynamoDB table and the GameState S3 bucket that communicates with the mobile app via web services.",
        "correct": false
      },
      {
        "text": "Use temporary security credentials that assume a role providing access to the Score Data DynamoDB table and the Game State S3 bucket using web identity federation.",
        "correct": true
      },
      {
        "text": "Use Login with Amazon allowing users to sign in with an Amazon account providing the mobile app with access to the Score Data DynamoDB table and the Game State S3 bucket.",
        "correct": false
      },
      {
        "text": "Use an IAM user with access credentials assigned a role providing access to the Score Data DynamoDB table and the Game State S3 bucket for distribution with the mobile app.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "If your DB instance runs out of storage space or file system resources, its status will change to [...] and your DB Instance will no longer be available.",
    "options": [
      {
        "text": "storage-overflow.",
        "correct": false
      },
      {
        "text": "storage-full.",
        "correct": true
      },
      {
        "text": "storage-exceed.",
        "correct": false
      },
      {
        "text": "storage-overage.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Your application is using an ELB in front of an Auto Scaling group of web/application servers deployed across two AZs and a Multi-AZ RDS Instance for data persistence. The database CPU is often above 80% usage and 90% of I/O operations on the database are reads. To improve performance you recently added a single-node Memcached ElastiCache Cluster to cache frequent DB query results. In the next weeks the overall workload is expected to grow by 30%. Do you need to change anything in the architecture to maintain the high availability of the application with the anticipated additional load? Why?",
    "options": [
      {
        "text": "Yes, you should deploy two Memcached ElastiCache Clusters in different AZs because the RDS instance will not be able to handle the load if the cache node fails.",
        "correct": true
      },
      {
        "text": "No, if the cache node fails you can always get the same data from the DB without having any availability impact.",
        "correct": false
      },
      {
        "text": "No, if the cache node fails the automated ElastiCache node recovery feature will prevent any availability impact.",
        "correct": false
      },
      {
        "text": "Yes, you should deploy the Memcached ElastiCache Cluster with two nodes in the same AZ as the RDS DB master instance to handle the load if one cache node fails.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "How many Elastic IP by default in Amazon Account?",
    "options": [
      {
        "text": "1 Elastic IP.",
        "correct": false
      },
      {
        "text": "3 Elastic IP.",
        "correct": false
      },
      {
        "text": "5 Elastic IP.",
        "correct": false
      },
      {
        "text": "0 Elastic IP.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What would be the best way to retrieve the public IP address of your EC2 instance using the CLI?",
    "options": [
      {
        "text": "Using tags.",
        "correct": false
      },
      {
        "text": "Using traceroute.",
        "correct": false
      },
      {
        "text": "Using ipconfig.",
        "correct": false
      },
      {
        "text": "Using instance metadata.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company is building a two-tier web application to serve dynamic transaction-based content. The data tier is leveraging an Online Transactional Processing (OLTP) database. What services should you leverage to enable an elastic and scalable web tier?",
    "options": [
      {
        "text": "Elastic Load Balancing, Amazon EC2, and Auto Scaling.",
        "correct": true
      },
      {
        "text": "Elastic Load Balancing, Amazon RDS with Multi-AZ, and Amazon S3.",
        "correct": false
      },
      {
        "text": "Amazon RDS with Multi-AZ and Auto Scaling.",
        "correct": false
      },
      {
        "text": "Amazon EC2, Amazon DynamoDB, and Amazon S3.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are designing a connectivity solution between on-premises infrastructure and Amazon VPC. Your servers on-premises will be communicating with your VPC instances. You will be establishing IPSec tunnels over the internet. You will be using VPN gateways and terminating the IPsec tunnels on AWS supported customer gateways. Which of the following objectives would you achieve by implementing an IPSec tunnel as outlined above? (Choose 4 answers)",
    "options": [
      {
        "text": "End-to-end protection of data in transit.",
        "correct": false
      },
      {
        "text": "End-to-end Identity authentication.",
        "correct": false
      },
      {
        "text": "Data encryption across the Internet.",
        "correct": true
      },
      {
        "text": "Protection of data in transit over the Internet.",
        "correct": true
      },
      {
        "text": "Peer identity authentication between VPN gateway and customer gateway.",
        "correct": true
      },
      {
        "text": "Data integrity protection across the Internet.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have been storing massive amounts of data on Amazon Glacier for the past 2 years and now start to wonder if there are any limitations on this. What is the correct answer to your question?",
    "options": [
      {
        "text": "The total volume of data is limited but the number of archives you can store are unlimited.",
        "correct": false
      },
      {
        "text": "The total volume of data is unlimited but the number of archives you can store are limited.",
        "correct": false
      },
      {
        "text": "The total volume of data and number of archives you can store are unlimited.",
        "correct": true
      },
      {
        "text": "The total volume of data is limited and the number of archives you can store are limited.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "How are the EBS snapshots saved on Amazon S3?",
    "options": [
      {
        "text": "Exponentially.",
        "correct": false
      },
      {
        "text": "Incrementally.",
        "correct": true
      },
      {
        "text": "EBS snapshots are not stored in the Amazon S3.",
        "correct": false
      },
      {
        "text": "Decrementally.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "An online gaming site asked you if you can deploy a database that is a fast, highly scalable NoSQL database service in AWS for a new site that he wants to build. Which database should you recommend?",
    "options": [
      {
        "text": "Amazon DynamoDB.",
        "correct": true
      },
      {
        "text": "Amazon RDS.",
        "correct": false
      },
      {
        "text": "Amazon Redshift.",
        "correct": false
      },
      {
        "text": "Amazon SimpleDB.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You have three Amazon EC2 instances with Elastic IP addresses in the US East (Virginia) region, and you want to distribute requests across all three IPs evenly for users for whom US East (Virginia) is the appropriate region. How many EC2 instances would be sufficient to distribute requests in other regions?",
    "options": [
      {
        "text": "3.",
        "correct": false
      },
      {
        "text": "9.",
        "correct": false
      },
      {
        "text": "2.",
        "correct": false
      },
      {
        "text": "1.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are the new IT architect in a company that operates a mobile sleep tracking application. When activated at night, the mobile app is sending collected data points of 1 kilobyte every 5 minutes to your backend. The backend takes care of authenticating the user and writing the data points into an Amazon DynamoDB table. Every morning, you scan the table to extract and aggregate last night's data on a per user basis, and store the results in Amazon S3. Users are notified via Amazon SNS mobile push notifications that new data is available, which is parsed and visualized by the mobile app. Currently you have around 100k users who are mostly based out of North America. You have been tasked to optimize the architecture of the backend system to lower cost. What would you recommend? (Choose 2 answers)",
    "options": [
      {
        "text": "Create a new Amazon DynamoDB table each day and drop the one for the previous day after its data is on Amazon S3.",
        "correct": true
      },
      {
        "text": "Have the mobile app access Amazon DynamoDB directly instead of JSON files stored on Amazon S3.",
        "correct": false
      },
      {
        "text": "Introduce an Amazon SQS queue to buffer writes to the Amazon DynamoDB table and reduce provisioned write throughput.",
        "correct": true
      },
      {
        "text": "Introduce Amazon Elasticache to cache reads from the Amazon DynamoDB table and reduce provisioned read throughput.",
        "correct": false
      },
      {
        "text": "Write data directly into an Amazon Redshift cluster replacing both Amazon DynamoDB and Amazon S3.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You are implementing a URL whitelisting system for a company that wants to restrict outbound HTTPS connections to specific domains from their EC2-hosted applications. You deploy a single EC2 instance running proxy software and configure it to accept traffic from all subnets and EC2 instances in the VPC. You configure the proxy to only pass through traffic to domains that you define in its whitelist configuration. You have a nightly maintenance window of 10 minutes where all instances fetch new software updates. Each update is about 200MB in size and there are 500 instances in the VPC that routinely fetch updates. After a few days you notice that some machines are failing to successfully download some, but not all of their updates within the maintenance window. The download URLs used for these updates are correctly listed in the proxy's whitelist configuration and you are able to access them manually using a web browser on the instances. What might be happening? (Choose 2 answers)",
    "options": [
      {
        "text": "You are running the proxy on an undersized EC2 instance type so network throughput is not sufficient for all instances to download their updates in time.",
        "correct": true
      },
      {
        "text": "You are running the proxy on a sufficiently-sized EC2 instance in a private subnet and its network throughput is being throttled by a NAT running on an undersized EC2 instance.",
        "correct": true
      },
      {
        "text": "The route table for the subnets containing the affected EC2 instances is not configured to direct network traffic for the software update locations to the proxy.",
        "correct": false
      },
      {
        "text": "You have not allocated enough storage to the EC2 instance running the proxy so the network buffer is filling up, causing some requests to fail.",
        "correct": false
      },
      {
        "text": "You are running the proxy in a public subnet but have not allocated enough EIPs to support the needed network throughput through the Internet Gateway (IGW).",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are playing around with setting up stacks using JSON templates in CloudFormation to try and understand them a little better. You have set up about 5 or 6 but now start to wonder if you are being charged for these stacks. What is AWS's billing policy regarding stack resources?",
    "options": [
      {
        "text": "You are not charged for the stack resources if they are not taking any traffic.",
        "correct": false
      },
      {
        "text": "You are charged for the stack resources for the time they were operating (even if you deleted the stack right away).",
        "correct": true
      },
      {
        "text": "You are charged for the stack resources for the time they were operating (but not if you deleted the stack within 60 minutes).",
        "correct": false
      },
      {
        "text": "You are charged for the stack resources for the time they were operating (but not if you deleted the stack within 30 minutes).",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What does Amazon Cloud Formation provide?",
    "options": [
      {
        "text": "The ability to setup Autoscaling for Amazon EC2 instances.",
        "correct": false
      },
      {
        "text": "None of these.",
        "correct": false
      },
      {
        "text": "A templated resource creation for Amazon Web Services.",
        "correct": false
      },
      {
        "text": "A template to map network resources for Amazon Web Services.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are signed in as root user on your account but there is an Amazon S3 bucket under your account that you cannot access. What is a possible reason for this?",
    "options": [
      {
        "text": "An IAM user assigned a bucket policy to an Amazon S3 bucket and didn't specify the root user as a principal",
        "correct": true
      },
      {
        "text": "The S3 bucket is full.",
        "correct": false
      },
      {
        "text": "The S3 bucket has reached the maximum number of objects allowed.",
        "correct": false
      },
      {
        "text": "You are in the wrong Availability Zone.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "When creation of an EBS snapshot is initiated, but not completed, the EBS volume?",
    "options": [
      {
        "text": "Can be used while the snapshot is in progress.",
        "correct": false
      },
      {
        "text": "Cannot be detached or attached to an EC2 instance until the snapshot completes.",
        "correct": false
      },
      {
        "text": "Can be used in read-only mode while the snapshot is in progress.",
        "correct": false
      },
      {
        "text": "Cannot be used until the snapshot completes.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What does Amazon SES stand for?",
    "options": [
      {
        "text": "Simple Elastic Server.",
        "correct": false
      },
      {
        "text": "Simple Email Service.",
        "correct": true
      },
      {
        "text": "Software Email Solution.",
        "correct": false
      },
      {
        "text": "Software Enabled Server.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You receive a bill from AWS but are confused because you see you are incurring different costs for the exact same storage size in different regions on Amazon S3. You ask AWS why this is so. What response would you expect to receive from AWS?",
    "options": [
      {
        "text": "We charge less in different time zones.",
        "correct": false
      },
      {
        "text": "We charge less where our costs are less.",
        "correct": true
      },
      {
        "text": "This will balance out next bill.",
        "correct": false
      },
      {
        "text": "It must be a mistake.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Disabling automated backups [...] disable the point-in-time recovery.",
    "options": [
      {
        "text": "if configured to can.",
        "correct": false
      },
      {
        "text": "will never.",
        "correct": false
      },
      {
        "text": "will.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user has launched a large EBS backed EC2 instance in the US-East-1a region. The user wants to achieve Disaster Recovery (DR) for that instance by creating another small instance in Europe. How can the user achieve DR?",
    "options": [
      {
        "text": "Copy the instance from the US East region to the EU region.",
        "correct": false
      },
      {
        "text": "Use the 'Launch more like this' option to copy the instance from one region to another.",
        "correct": false
      },
      {
        "text": "Copy the running instance using the 'Instance Copy' command to the EU region.",
        "correct": false
      },
      {
        "text": "Create an AMI of the instance and copy the AMI to the EU region. Then launch the instance from the EU AMI.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "How many relational database engines does RDS currently support?",
    "options": [
      {
        "text": "Three: MySQL, Oracle and Microsoft SQL Server.",
        "correct": false
      },
      {
        "text": "Just two: MySQL and Oracle.",
        "correct": false
      },
      {
        "text": "Five: MySQL, PostgreSQL, MongoDB, Cassandra and SQLite.",
        "correct": false
      },
      {
        "text": "Eight: Amazon Aurora PostgreSQL-Compatible Edition, Amazon Aurora MySQL-Compatible Edition, RDS for PostgreSQL, RDS for MySQL, RDS for MariaDB, RDS for SQL Server, RDS for Oracle, and RDS for Db2.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Are you able to integrate a multi-factor token service with the AWS Platform?",
    "options": [
      {
        "text": "Yes, you can integrate private multi-factor token devices to authenticate users to the AWS platform.",
        "correct": false
      },
      {
        "text": "No, you cannot integrate multi-factor token devices with the AWS platform.",
        "correct": false
      },
      {
        "text": "Yes, using the AWS multi-factor token devices to authenticate users on the AWS platform.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What is the default maximum number of MFA devices in use per AWS account (at the root account level)?",
    "options": [
      {
        "text": "1.",
        "correct": true
      },
      {
        "text": "5.",
        "correct": false
      },
      {
        "text": "15.",
        "correct": false
      },
      {
        "text": "10.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Select the correct statement: Within Amazon EC2, when using Linux instances, the device name /dev/sda1 is [...].",
    "options": [
      {
        "text": "reserved for EBS volumes.",
        "correct": false
      },
      {
        "text": "recommended for EBS volumes.",
        "correct": false
      },
      {
        "text": "recommended for instance store volumes.",
        "correct": false
      },
      {
        "text": "reserved for the root device.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Does Amazon Route 53 support NS Records?",
    "options": [
      {
        "text": "Yes, it supports Name Service records.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "It supports only MX records.",
        "correct": false
      },
      {
        "text": "Yes, it supports Name Server records.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Your web application front end consists of multiple EC2 instances behind an Elastic Load Balancer. You configured ELB to perform health checks on these EC2 instances, if an instance fails to pass health checks, which statement will be true?",
    "options": [
      {
        "text": "The instance gets terminated automatically by the ELB.",
        "correct": false
      },
      {
        "text": "The instance gets quarantined by the ELB for root cause analysis.",
        "correct": false
      },
      {
        "text": "The instance is replaced automatically by the ELB.",
        "correct": false
      },
      {
        "text": "The ELB stops sending traffic to the instance that failed its health check.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "George has launched three EC2 instances inside the US-East-1a zone with his AWS account. Ray has launched two EC2 instances in the US-East-1a zone with his AWS account. Which of the below mentioned statements will help George and Ray understand the Availability Zone (AZ) concept better?",
    "options": [
      {
        "text": "All the instances of George and Ray can communicate over a private IP with a minimal cost.",
        "correct": false
      },
      {
        "text": "The US-East-1a region of George and Ray can be different Availability Zones.",
        "correct": true
      },
      {
        "text": "All the instances of George and Ray can communicate over a private IP without any cost.",
        "correct": false
      },
      {
        "text": "The instances of George and Ray will be running in the same data centre.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Once again your customers are concerned about the security of their sensitive data and with their latest enquiry ask about what happens to old storage devices on AWS. What would be the best answer to this question?",
    "options": [
      {
        "text": "AWS reformats the disks and uses them again.",
        "correct": false
      },
      {
        "text": "AWS uses the techniques detailed in DoD 5220.22-M to destroy data as part of the decommissioning process.",
        "correct": true
      },
      {
        "text": "AWS uses their own proprietary software to destroy data as part of the decommissioning process.",
        "correct": false
      },
      {
        "text": "AWS uses a 3rd party security organization to destroy data as part of the decommissioning process.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which of the following are characteristics of Amazon VPC subnets? (Choose 2 answers)",
    "options": [
      {
        "text": "Each subnet spans at least 2 Availability Zones to provide a high-availability environment.",
        "correct": false
      },
      {
        "text": "Each subnet maps to a single Availability Zone.",
        "correct": true
      },
      {
        "text": "CIDR block mask of/25 is the smallest range supported.",
        "correct": false
      },
      {
        "text": "By default, all subnets can route between each other, whether they are private or public.",
        "correct": false
      },
      {
        "text": "Instances in a private subnet can communicate with the Internet only if they have an Elastic IP.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which AWS instance address has the following characteristics? 'If you stop an instance, its Elastic IP address is unmapped, and you must remap it when you restart the instance.'",
    "options": [
      {
        "text": "Both A and B.",
        "correct": false
      },
      {
        "text": "None of these.",
        "correct": false
      },
      {
        "text": "VPC Addresses.",
        "correct": false
      },
      {
        "text": "EC2 Addresses.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are designing a data leak prevention solution for your VPC environment. You want your VPC Instances to be able to access software depots and distributions on the Internet for product updates. The depots and distributions are accessible via third party CONs by their URLs. You want to explicitly deny any other outbound connections from your VPC instances to hosts on the internet. Which of the following options would you consider?",
    "options": [
      {
        "text": "Configure a web proxy server in your VPC and enforce URL-based ru les for outbound access Remove default routes.",
        "correct": true
      },
      {
        "text": "Implement security groups and configure outbound rules to only permit traffic to software depots.",
        "correct": false
      },
      {
        "text": "Move all your instances into private VPC subnets remove default routes from all routing tables and add specific routes to the software depots and distributions only.",
        "correct": false
      },
      {
        "text": "Implement network access control lists to all specific destinations, with an Implicit deny as a rule.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What is an isolated database environment running in the cloud (Amazon RDS) called?",
    "options": [
      {
        "text": "DB Instance.",
        "correct": true
      },
      {
        "text": "DB Unit.",
        "correct": false
      },
      {
        "text": "DB Server.",
        "correct": false
      },
      {
        "text": "DB Volume.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user is sending bulk emails using AWS SES. The emails are not reaching some of the targeted audience because they are not authorized by the ISPs. How can the user ensure that the emails are all delivered?",
    "options": [
      {
        "text": "Send an email using DKIM with SE.",
        "correct": true
      },
      {
        "text": "Send an email using SMTP with SE.",
        "correct": false
      },
      {
        "text": "Open a ticket with AWS support to get it authorized with the IS.",
        "correct": false
      },
      {
        "text": "Authorize the ISP by sending emails from the development account.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What's an ECU?",
    "options": [
      {
        "text": "Extended Cluster User.",
        "correct": false
      },
      {
        "text": "None of these.",
        "correct": false
      },
      {
        "text": "Elastic Computer Usage.",
        "correct": false
      },
      {
        "text": "Elastic Compute Unit.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You would like to create a mirror image of your production environment in another region for disaster recovery purposes. Which of the following AWS resources do not need to be recreated in the second region? (Choose 2 answers)",
    "options": [
      {
        "text": "Route 53 Record Sets.",
        "correct": true
      },
      {
        "text": "IAM Roles.",
        "correct": true
      },
      {
        "text": "Elastic IP Addresses (EIP).",
        "correct": false
      },
      {
        "text": "EC2 Key Pairs.",
        "correct": false
      },
      {
        "text": "Launch configurations.",
        "correct": false
      },
      {
        "text": "Security Groups.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which procedure for backing up a relational database on EC2 that is using a set of RAIDed EBS volumes for storage minimizes the time during which the database cannot be written to and results in a consistent backup?",
    "options": [
      {
        "text": "1. Detach EBS volumes, 2. Start EBS snapshot of volumes, 3. Re-attach EBS volumes.",
        "correct": true
      },
      {
        "text": "1. Stop the EC2 Instance. 2. Snapshot the EBS volumes.",
        "correct": false
      },
      {
        "text": "1. Suspend disk 1/0, 2. Create an image of the EC2 Instance, 3. Resume disk 1/0.",
        "correct": false
      },
      {
        "text": "1. Suspend disk 1/0, 2. Start EBS snapshot of volumes, 3. Resume disk 1/0.",
        "correct": false
      },
      {
        "text": "1. Suspend disk 1/0, 2. Start EBS snapshot of volumes, 3. Wait for snapshots to complete, 4. Resume disk 1/0.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "My Read Replica appears 'stuck' after a Multi-AZ failover and is unable to obtain or apply updates from the source DB Instance. What do I do?",
    "options": [
      {
        "text": "You will need to delete the Read Replica and create a new one to rep lace it.",
        "correct": true
      },
      {
        "text": "You will need to disassociate the DB Engine and re associate it.",
        "correct": false
      },
      {
        "text": "The instance should be deployed to Single AZ and then moved to Multi-AZ once again.",
        "correct": false
      },
      {
        "text": "You will need to delete the DB Instance and create a new one to replace it.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are setting up some IAM user policies and have also become aware that some services support resource-based permissions, which let you attach policies to the service's resources instead of to IAM users or groups. Which of the below statements is true in regards to resource-level permissions?",
    "options": [
      {
        "text": "All services support resource-level permissions for all actions.",
        "correct": false
      },
      {
        "text": "Resource-level permissions are supported by Amazon CloudFront.",
        "correct": false
      },
      {
        "text": "All services support resource-level permissions only for some actions.",
        "correct": false
      },
      {
        "text": "Some services support resource-level permissions only for some actions.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have some very sensitive data stored on AWS S3 and want to try every possible alternative to keeping it secure in regards to access control. What are the mechanisms available for access control on AWS S3?",
    "options": [
      {
        "text": "(IAM) policies, Access Control Lists (ACLs), bucket policies, and query string authentication.",
        "correct": true
      },
      {
        "text": "(IAM) policies, Access Control Lists (ACLs) and bucket policies.",
        "correct": false
      },
      {
        "text": "Access Control Lists (ACLs), bucket policies, and query string authentication.",
        "correct": false
      },
      {
        "text": "(IAM) policies, Access Control Lists (ACLs), bucket policies, query string authentication and encryption.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are implementing AWS Direct Connect. You intend to use AWS public service end points such as Amazon S3, across the AWS Direct Connect link. You want other Internet traffic to use your existing link to an Internet Service Provider. What is the correct way to configure AWS Direct connect for access to services such as Amazon S3?",
    "options": [
      {
        "text": "Configure a public Interface on your AWS Direct Connect link. Configure a static route via your AWS Direct Connect link that points to Amazon S3 Advertise a default route to AWS using BGP.",
        "correct": false
      },
      {
        "text": "Create a private interface on your AWS Direct Connect link. Configure a static route via your AWS Direct connect link that points to Amazon S3 Configure specific routes to your network in your VPC.",
        "correct": false
      },
      {
        "text": "Create a public interface on your AWS Direct Connect link. Redistribute BGP routes into your existing routing infrastructure; advertise specific routes for your network to AWS.",
        "correct": true
      },
      {
        "text": "Create a private interface on your AWS Direct connect link. Redistribute BGP routes into your existing routing infrastructure and advertise a default route to AWS.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are setting up your first Amazon Virtual Private Cloud (Amazon VPC) network so you decide you should probably use the AWS Management Console and the VPC Wizard. Which of the following is not an option for network architectures after launching the 'Start VPC Wizard' in Amazon VPC page on the AWS Management Console?",
    "options": [
      {
        "text": "VPC with a Single Public Subnet Only.",
        "correct": false
      },
      {
        "text": "VPC with a Public Subnet Only and Hardware VPN Access.",
        "correct": true
      },
      {
        "text": "VPC with Public and Private Subnets and Hardware VPN Access.",
        "correct": false
      },
      {
        "text": "VPC with a Private Subnet Only and Hardware VPN Access.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "True or False: A VPC contains multiple subnets, where each subnet can span multiple Availability Zones.",
    "options": [
      {
        "text": "This is true only if requested during the set-up of VPC.",
        "correct": false
      },
      {
        "text": "This is true.",
        "correct": true
      },
      {
        "text": "This is false.",
        "correct": false
      },
      {
        "text": "This is true only for US regions.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Amazon RDS automated backups and DB Snapshots are currently supported for only the [...] storage engine.",
    "options": [
      {
        "text": "InnoDB.",
        "correct": true
      },
      {
        "text": "MyISAM.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "While signing in REST/ Query requests, for additional security, you should transmit your requests using Secure Sockets Layer (SSL) by using [...].",
    "options": [
      {
        "text": "HTTP.",
        "correct": false
      },
      {
        "text": "Internet Protocol Security (IPsec).",
        "correct": false
      },
      {
        "text": "TLS (Transport Layer Security).",
        "correct": false
      },
      {
        "text": "HTTPS.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Out of the stripping options available for the EBS volumes, which one has the following disadvantage: 'Doubles the amount of 1/0 required from the instance to EBS compared to RAID 0, because you're mirroring all writes to a pair of volumes, limiting how much you can stripe.'?",
    "options": [
      {
        "text": "Raid 0.",
        "correct": false
      },
      {
        "text": "RAID 1+0 (RAID 10).",
        "correct": true
      },
      {
        "text": "Raid 1.",
        "correct": false
      },
      {
        "text": "Raid.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Can I encrypt connections between my application and my DB Instance using SSL?",
    "options": [
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "Only in VPC.",
        "correct": false
      },
      {
        "text": "Only in certain regions.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which of the following items are required to allow an application deployed on an EC2 instance to write data to a DynamoDB table? Assume that no security keys are allowed to be stored on the EC2 instance. (Choose 3 answers)",
    "options": [
      {
        "text": "Create an IAM Role that allows write access to the DynamoDB table.",
        "correct": true
      },
      {
        "text": "Add an IAM Role to a running EC2 instance.",
        "correct": true
      },
      {
        "text": "Create an IAM User that allows write access to the Dynamo DB table.",
        "correct": false
      },
      {
        "text": "Add an IAM User to a running EC2 instance.",
        "correct": false
      },
      {
        "text": "Launch an EC2 Instance with the IAM Role included in the launch configuration.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Identify a true statement about the On-Demand instances purchasing option provided by Amazon EC2.",
    "options": [
      {
        "text": "Pay for the instances that you use by the hour, with no long-term commitments or up-front payments.",
        "correct": true
      },
      {
        "text": "Make a low, one-time, up-front payment for an instance, reserve it for a one- or three-year term, and pay a significantly lower hourly rate for these instances.",
        "correct": false
      },
      {
        "text": "Pay for the instances that you use by the hour, with long-term commitments or up-front payments.",
        "correct": false
      },
      {
        "text": "Make a high, one-time, all-front payment for an instance, reserve it for a one- or three-year term, and pay a significantly higher hourly rate for these instances.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "When will you incur costs with an Elastic IP address (EIP)?",
    "options": [
      {
        "text": "When an EIP is allocated.",
        "correct": false
      },
      {
        "text": "When it is allocated and associated with a running instance.",
        "correct": false
      },
      {
        "text": "When it is allocated and associated with a stopped instance.",
        "correct": false
      },
      {
        "text": "Costs are incurred regardless of whether the ElP is associated with a running instance.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "IAM provides several policy templates you can use to automatically assign permissions to the groups you create. The [...] policy template gives the Admins group permission to access all account resources, except your AWS account information.",
    "options": [
      {
        "text": "Read Only Access.",
        "correct": false
      },
      {
        "text": "Power User Access.",
        "correct": false
      },
      {
        "text": "AWS Cloud Formation Read Only Access.",
        "correct": false
      },
      {
        "text": "Administrator Access.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What does RRS stand for when talking about S3?",
    "options": [
      {
        "text": "Redundancy Removal System.",
        "correct": false
      },
      {
        "text": "Relational Rights Storage.",
        "correct": false
      },
      {
        "text": "Regional Rights Standard.",
        "correct": false
      },
      {
        "text": "Reduced Redundancy Storage.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Can I change the EC2 security groups after an instance is launched in EC2-Classic?",
    "options": [
      {
        "text": "Yes, you can change security groups after you launch an instance in EC2-Classic.",
        "correct": false
      },
      {
        "text": "No, you cannot change security groups after you launch an instance in EC2-Classic.",
        "correct": true
      },
      {
        "text": "Yes, you can only when you remove rules from a security group.",
        "correct": false
      },
      {
        "text": "Yes, you can only when you add rules to a security group.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Please select the Amazon EC2 resource which cannot be tagged.",
    "options": [
      {
        "text": "Images (AMIs, kernels, RAM disks).",
        "correct": false
      },
      {
        "text": "Amazon EBS volumes.",
        "correct": false
      },
      {
        "text": "Elastic IP addresses.",
        "correct": true
      },
      {
        "text": "VPCs.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Does Route 53 support MX Records?",
    "options": [
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "It supports CNAME records, but not MX records.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "Only Primary MX records. Secondary MX records are not supported.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following notification endpoints or clients are supported by Amazon Simple Notification Service? (Choose 2 answers)",
    "options": [
      {
        "text": "Email.",
        "correct": true
      },
      {
        "text": "CloudFront distribution.",
        "correct": false
      },
      {
        "text": "File Transfer Protocol.",
        "correct": false
      },
      {
        "text": "Short Message Service.",
        "correct": true
      },
      {
        "text": "Simple Network Management Protocol.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "AWS Identity and Access Management is a web service that enables Amazon Web Services (AWS) customers to manage users and user permissions in AWS. In addition to supporting IAM user policies, some services support resource-based permissions. Which of the following services are supported by resource-based permissions?",
    "options": [
      {
        "text": "Amazon SNS, and Amazon SQS and AWS Direct Connect.",
        "correct": false
      },
      {
        "text": "Amazon S3 and Amazon SQS and Amazon ElastiCache.",
        "correct": false
      },
      {
        "text": "Amazon S3, Amazon SNS, Amazon SQS, Amazon Glacier and Amazon EB",
        "correct": true
      },
      {
        "text": "Amazon Glacier, Amazon SNS, and Amazon CloudWatch.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What does the following policy for Amazon EC2 do? { 'Statement':[{ 'Effect': 'Allow', 'Action':'ec2: Describe*', 'Resource':'*' }] }",
    "options": [
      {
        "text": "Allow users to use actions that start with 'Describe' over all the EC2 resources.",
        "correct": true
      },
      {
        "text": "Share an AMI with a partner.",
        "correct": false
      },
      {
        "text": "Share an AMI within the account.",
        "correct": false
      },
      {
        "text": "Allow a group to only be able to describe, run, stop, start, and terminate instances.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Which IAM role do you use to grant AWS Lambda permission to access a DynamoDB Stream?",
    "options": [
      {
        "text": "Dynamic role.",
        "correct": false
      },
      {
        "text": "Invocation role.",
        "correct": false
      },
      {
        "text": "Execution role.",
        "correct": true
      },
      {
        "text": "Event Source role.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Can resource record sets in a hosted zone have a different domain suffix (for example, <www.blog>. acme.com and <www.acme.ca>)?",
    "options": [
      {
        "text": "Yes, it can have for a maximum of three different TLDs.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "Yes, it can have depending on the TL.",
        "correct": true
      },
      {
        "text": "No.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "In Amazon Elastic Compute Cloud, which of the following is used for communication between instances in the same network (EC2-Classic or a VPC)?",
    "options": [
      {
        "text": "Private IP addresses.",
        "correct": true
      },
      {
        "text": "Elastic IP addresses.",
        "correct": false
      },
      {
        "text": "Static IP addresses.",
        "correct": false
      },
      {
        "text": "Public IP addresses.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A user is planning to host a mobile game on EC2 which sends notifications to active users on either high score or the addition of new features. The user should get this notification when he is online on his mobile device. Which of the below mentioned AWS services can help achieve this functionality?",
    "options": [
      {
        "text": "AWS Simple Notification Service.",
        "correct": true
      },
      {
        "text": "AWS Simple Email Service.",
        "correct": false
      },
      {
        "text": "AWS Mobile Communication Service.",
        "correct": false
      },
      {
        "text": "AWS Simple Queue Service.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You need to create an Amazon Machine Image (AMI) for a customer for an application which does not appear to be part of the standard AWS AMI template that you can see in the AWS console. What are the alternative possibilities for creating an AMI on AWS?",
    "options": [
      {
        "text": "You can purchase an AMIs from a third party but cannot create your own AMI.",
        "correct": false
      },
      {
        "text": "You can purchase an AMIs from a third party or can create your own AMI.",
        "correct": true
      },
      {
        "text": "Only AWS can create AMIs and you need to wait till it becomes available.",
        "correct": false
      },
      {
        "text": "Only AWS can create AMIs and you need to request them to create one for you.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Will I be charged if the DB instance is idle?",
    "options": [
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "Only is running in GovCloud.",
        "correct": false
      },
      {
        "text": "Only if running in VPC.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Your company has been storing a lot of data in Amazon Glacier and has asked for an inventory of what is in there exactly. So you have decided that you need to download a vault inventory. Which of the following statements is incorrect in relation to Vault Operations in Amazon Glacier?",
    "options": [
      {
        "text": "You can use Amazon Simple Notification Service (Amazon SNS) notifications to notify you when the job completes.",
        "correct": false
      },
      {
        "text": "A vault inventory refers to the list of archives in a vault.",
        "correct": false
      },
      {
        "text": "You can use Amazon Simple Queue Service (Amazon SQS) notifications to notify you when the job completes.",
        "correct": true
      },
      {
        "text": "Downloading a vault inventory is an asynchronous operation.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Your fortune 500 company has undertaken a TCO analysis evaluating the use of Amazon S3 versus acquiring more hardware. The outcome was that all employees would be granted access to use Amazon S3 for storage of their personal documents. Which of the following will you need to consider so you can set up a solution that incorporates single sign-on from your corporate AD or LDAP directory and restricts access for each user to a designated user folder in a bucket? (Choose 3 answers)",
    "options": [
      {
        "text": "Setting up a federation proxy or identity provider.",
        "correct": true
      },
      {
        "text": "Using AWS Security Token Service to generate temporary tokens.",
        "correct": true
      },
      {
        "text": "Tagging each folder in the bucket.",
        "correct": false
      },
      {
        "text": "Configuring IAM role.",
        "correct": true
      },
      {
        "text": "Setting up a matching IAM user for every user in your corporate directory that needs access to a folder in the bucket.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Your company policies require encryption of sensitive data at rest. You are considering the possible options for protecting data while storing it at rest on an EBS data volume, attached to an EC2 instance. Which of these options would allow you to encrypt your data at rest? (Choose 3 answers)",
    "options": [
      {
        "text": "Implement third party volume encryption tools.",
        "correct": true
      },
      {
        "text": "Do nothing as EBS volumes are encrypted by default.",
        "correct": false
      },
      {
        "text": "Encrypt data inside your applications before storing it on EBS.",
        "correct": true
      },
      {
        "text": "Encrypt data using native data encryption drivers at the file system level.",
        "correct": true
      },
      {
        "text": "Implement SSL/TLS for all services running on the server.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A scope has been handed to you to set up a super fast gaming server and you decide that you will use Amazon DynamoDB as your database. For efficient access to data in a table, Amazon DynamoDB creates and maintains indexes for the primary key attributes. A secondary index is a data structure that contains a subset of attributes from a table, along with an alternate key to support Query operations. How many types of secondary indexes does DynamoDB support?",
    "options": [
      {
        "text": "2.",
        "correct": true
      },
      {
        "text": "16.",
        "correct": false
      },
      {
        "text": "4.",
        "correct": false
      },
      {
        "text": "As many as you need.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "True or False: in Amazon Route 53, you can create a hosted zone for a top-level domain (TLD).",
    "options": [
      {
        "text": "False.",
        "correct": true
      },
      {
        "text": "False, Amazon Route 53 automatically creates it for you.",
        "correct": false
      },
      {
        "text": "True, only if you send an XML document with a CreateHostedZoneRequest element for TLD.",
        "correct": false
      },
      {
        "text": "True.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You want to use AWS Import/Export to send data from your S3 bucket to several of your branch offices. What should you do if you want to send 10 storage units to AWS?",
    "options": [
      {
        "text": "Make sure your disks are encrypted prior to shipping.",
        "correct": false
      },
      {
        "text": "Make sure you format your disks prior to shipping.",
        "correct": false
      },
      {
        "text": "Make sure your disks are 1TB or more.",
        "correct": false
      },
      {
        "text": "Make sure you submit a separate job request for each device.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You are deploying an application to track GPS coordinates of delivery trucks in the United States. Coordinates are transmitted from each delivery truck once every three seconds. You need to design an architecture that will enable real-time processing of these coordinates from multiple consumers. Which service should you use to implement data ingestion?",
    "options": [
      {
        "text": "Amazon Kinesis.",
        "correct": true
      },
      {
        "text": "AWS Data Pipeline.",
        "correct": false
      },
      {
        "text": "Amazon AppStream.",
        "correct": false
      },
      {
        "text": "Amazon Simple Queue Service.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "While performing the volume status checks, if the status is insufficient-data, what does it mean?",
    "options": [
      {
        "text": "The checks may still be in progress on the volume.",
        "correct": true
      },
      {
        "text": "The check has passed.",
        "correct": false
      },
      {
        "text": "The check has failed.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Can you create IAM security credentials for existing users?",
    "options": [
      {
        "text": "Yes, existing users can have security credentials associated with their account.",
        "correct": true
      },
      {
        "text": "No, IAM requires that all users who have credentials set up are not existing users.",
        "correct": false
      },
      {
        "text": "No, security credentials are created within GROUPS, and then users are associated to GROUPS at a later time.",
        "correct": false
      },
      {
        "text": "Yes, but only IAM credentials, not ordinary security credentials.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Can I move a Reserved Instance from one Region to another?",
    "options": [
      {
        "text": "No.",
        "correct": true
      },
      {
        "text": "Only if they are moving into GovCloud.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "Only if they are moving to US East from another region.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A user has created an ELB with the Availability Zone US-East-1A. The user wants to add more zones to ELB to achieve High Availability. How can the user add more zones to the existing ELB?",
    "options": [
      {
        "text": "The user should stop the ELB and add zones and instances as required.",
        "correct": false
      },
      {
        "text": "The only option is to launch instances in different zones and add to ELB.",
        "correct": false
      },
      {
        "text": "It is not possible to add more zones to the existing ELB.",
        "correct": false
      },
      {
        "text": "The user can add zones on the fly from the AWS console.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Amazon SWF is designed to help users \u2026",
    "options": [
      {
        "text": "Design graphical user interface interactions.",
        "correct": false
      },
      {
        "text": "Manage user identification and authorization.",
        "correct": false
      },
      {
        "text": "Store Web content.",
        "correct": false
      },
      {
        "text": "Coordinate synchronous and asynchronous tasks which are distributed and fault tolerant.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which technique can be used to integrate AWS IAM (Identity and Access Management) with an on-premise LDAP (Lightweight Directory Access Protocol) directory service?",
    "options": [
      {
        "text": "Use an IAM policy that references the LDAP account identifiers and the AWS credentials.",
        "correct": false
      },
      {
        "text": "Use SAML (Security Assertion Markup Language) to enable single sign-on between AWS and LDAP.",
        "correct": true
      },
      {
        "text": "Use AWS Security Token Service from an identity broker to issue short-lived AWS credentials.",
        "correct": false
      },
      {
        "text": "Use IAM roles to automatically rotate the IAM credentials when LDAP credentials are updated.",
        "correct": false
      },
      {
        "text": "Use the LDAP credentials to restrict a group of users from launching specific EC2 instance types.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are building a solution for a customer to extend their on-premises data center to AWS. The customer requires a 50-Mbps dedicated and private connection to their VPC. Which AWS product or feature satisfies this requirement?",
    "options": [
      {
        "text": "Amazon VPC peering.",
        "correct": false
      },
      {
        "text": "Elastic IP Addresses.",
        "correct": false
      },
      {
        "text": "AWS Direct Connect.",
        "correct": true
      },
      {
        "text": "Amazon VPC virtual private gateway.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A customer wants to leverage Amazon Simple Storage Service (S3) and Amazon Glacier as part of their backup and archive infrastructure. The customer plans to use third-party software to support this integration. Which approach will limit the access of the third party software to only the Amazon S3 bucket named 'company-backup'?",
    "options": [
      {
        "text": "A custom bucket policy limited to the Amazon S3 API in the Amazon Glacier archive 'company backup'.",
        "correct": false
      },
      {
        "text": "A custom bucket policy limited to the Amazon S3 API in 'company-backup'.",
        "correct": false
      },
      {
        "text": "A custom IAM user policy limited to the Amazon S3 API for the Amazon Glacier archive 'company backup'.",
        "correct": false
      },
      {
        "text": "A custom IAM user policy limited to the Amazon S3 API in 'company-backup'.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A user needs to run a batch process which runs for 10 minutes. This will only be run once, or at maximum twice, in the next month, so the processes will be temporary only. The process needs 15 X-Large instances. The process downloads the code from S3 on each instance when it is launched, and then generates a temporary log file. Once the instance is terminated, all the data will be lost. Which of the below mentioned pricing models should the user choose in this case?",
    "options": [
      {
        "text": "Spot instance.",
        "correct": true
      },
      {
        "text": "Reserved instance.",
        "correct": false
      },
      {
        "text": "On-demand instance.",
        "correct": false
      },
      {
        "text": "EBS optimized instance.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You have been doing a lot of testing of your VPC Network by deliberately failing EC2 instances to test whether instances are failing over properly. Your customer who will be paying the AWS bill for all this asks you if he being charged for all these instances. You try to explain to him how the billing works on EC2 instances to the best of your knowledge. What would be an appropriate response to give to the customer in regards to this?",
    "options": [
      {
        "text": "Billing commences when Amazon EC2 AMI instance is completely up and billing ends as soon as the instance starts to shutdown.",
        "correct": false
      },
      {
        "text": "Billing only commences only after 1 hour of uptime and billing ends when the instance terminates.",
        "correct": false
      },
      {
        "text": "Billing commences when Amazon EC2 initiates the boot sequence of an AMI instance and billing ends when the instance shuts down.",
        "correct": true
      },
      {
        "text": "Billing commences when Amazon EC2 initiates the boot sequence of an AMI instance and billing ends as soon as the instance starts to shutdown.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Refer to the architecture diagram above of a batch processing solution using Simple Queue Service (SQS) to set up a message queue between EC2 instances which are used as batch processors Cloud Watch monitors the number of Job requests (queued messages) and an Auto Scaling group adds or deletes batch servers automatically based on parameters set in Cloud Watch alarms. You can use this architecture to implement which of the following features in a cost effective and efficient manner?",
    "options": [
      {
        "text": "Reduce the overall lime for executing jobs through parallel processing by allowing a busy EC2 instance that receives a message to pass it to the next instance in a daisy-chain setup.",
        "correct": false
      },
      {
        "text": "Implement fault tolerance against EC2 instance failure since messages would remain in SQS and worn can continue with recovery of EC2 instances implement fault tolerance against SQS failure by backing up messages to S3.",
        "correct": false
      },
      {
        "text": "Implement message passing between EC2 instances within a batch by exchanging messages through SQS.",
        "correct": true
      },
      {
        "text": "Coordinate number of EC2 instances with number of job requests automatically thus Improving cost effectiveness.",
        "correct": false
      },
      {
        "text": "Handle high priority jobs before lower priority jobs by assigning a priority metadata fie ld to SQS messages.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are migrating an internal server on your DC to an EC2 instance with EBS volume. Your server disk usage is around 500GB so you just copied all your data to a 2TB disk to be used with AWS Import/Export. Where will the data be imported once it arrives at Amazon?",
    "options": [
      {
        "text": "To a 2TB EBS volume.",
        "correct": false
      },
      {
        "text": "To an S3 bucket with 2 objects of 1TB.",
        "correct": true
      },
      {
        "text": "To an 500GB EBS volume.",
        "correct": false
      },
      {
        "text": "To an S3 bucket as a 2TB snapshot.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Is there any way to own a direct connection to Amazon Web Services?",
    "options": [
      {
        "text": "You can create an encrypted tunnel to VPC, but you don't own the connection.",
        "correct": false
      },
      {
        "text": "Yes, it's called Amazon Dedicated Connection.",
        "correct": false
      },
      {
        "text": "No, AWS only allows access from the public Internet.",
        "correct": false
      },
      {
        "text": "Yes, it's called Direct Connect.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which of the following strategies can be used to control access to your Amazon EC2 instances?",
    "options": [
      {
        "text": "DB security groups.",
        "correct": false
      },
      {
        "text": "IAM policies.",
        "correct": false
      },
      {
        "text": "None of these.",
        "correct": false
      },
      {
        "text": "EC2 security groups.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A client of yours has a huge amount of data stored on Amazon S3, but is concerned about someone stealing it while it is in transit. You know that all data is encrypted in transit on AWS, but which of the following is wrong when describing server-side encryption on AWS?",
    "options": [
      {
        "text": "Amazon S3 server-side encryption employs strong multi-factor encryption.",
        "correct": false
      },
      {
        "text": "Amazon S3 server-side encryption uses one of the strongest block ciphers available, 256-bit Advanced Encryption Standard (AES-256), to encrypt your data.",
        "correct": false
      },
      {
        "text": "In server-side encryption, you manage encryption/decryption of your data, the encryption keys, and related tools.",
        "correct": true
      },
      {
        "text": "Server-side encryption is about data encryption at rest\u2015that is, Amazon S3 encrypts your data as it writes it to disks.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "When you run a DB Instance as a Multi-AZ deployment, the [...] serves database writes and reads",
    "options": [
      {
        "text": "secondary.",
        "correct": false
      },
      {
        "text": "backup.",
        "correct": false
      },
      {
        "text": "stand by.",
        "correct": false
      },
      {
        "text": "primary.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "In Amazon EC2, how many Elastic IP addresses can you have by default?",
    "options": [
      {
        "text": "10.",
        "correct": false
      },
      {
        "text": "2.",
        "correct": false
      },
      {
        "text": "5.",
        "correct": true
      },
      {
        "text": "20.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user has created photo editing software and hosted it on EC2. The software accepts requests from the user about the photo format and resolution and sends a message to S3 to enhance the picture accordingly. Which of the below mentioned AWS services will help make a scalable software with the AWS infrastructure in this scenario?",
    "options": [
      {
        "text": "AWS Simple Notification Service.",
        "correct": false
      },
      {
        "text": "AWS Simple Queue Service.",
        "correct": true
      },
      {
        "text": "AWS Elastic Transcoder.",
        "correct": false
      },
      {
        "text": "AWS Glacier.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Using Amazon CloudWatch's Free Tier, what is the frequency of metric updates which you receive?",
    "options": [
      {
        "text": "5 minutes.",
        "correct": true
      },
      {
        "text": "500 milliseconds.",
        "correct": false
      },
      {
        "text": "30 seconds",
        "correct": false
      },
      {
        "text": "1 minute.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "When you resize the Amazon RDS DB instance, Amazon RDS will perform the upgrade during the next maintenance window. If you want the upgrade to be performed now, rather than waiting for the maintenance window, specify the [...] option.",
    "options": [
      {
        "text": "Apply Now.",
        "correct": false
      },
      {
        "text": "Apply Soon.",
        "correct": false
      },
      {
        "text": "Apply This.",
        "correct": false
      },
      {
        "text": "Apply Immediately.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user is running a webserver on EC2. The user wants to receive the SMS when the EC2 instance utilization is above the threshold limit. Which AWS services should the user configure in this case?",
    "options": [
      {
        "text": "AWS CloudWatch + AWS SQS.",
        "correct": false
      },
      {
        "text": "AWS CloudWatch + AWS SNS.",
        "correct": true
      },
      {
        "text": "AWS CloudWatch + AWS SES.",
        "correct": false
      },
      {
        "text": "AWS EC2 + AWS Cloudwatch.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "You're running an application on-premises due to its dependency on non-x86 hardware and want to use AWS for data backup. Your backup application is only able to write to POSIX-compatible block based storage. You have 140TB of data and would like to mount it as a single folder on your file server Users must be able to access portions of this data while the backups are taking place. What backup solution would be most appropriate for this use case?",
    "options": [
      {
        "text": "Use Storage Gateway and configure it to use Gateway Cached volumes.",
        "correct": true
      },
      {
        "text": "Configure your backup software to use S3 as the target for your data backups.",
        "correct": false
      },
      {
        "text": "Configure your backup software to use Glacier as the target for your data backups.",
        "correct": false
      },
      {
        "text": "Use Storage Gateway and configure it to use Gateway Stored volumes.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What happens to Amazon EBS root device volumes, by default, when an instance terminates?",
    "options": [
      {
        "text": "Amazon EBS root device volumes are moved to IA",
        "correct": false
      },
      {
        "text": "Amazon EBS root device volumes are copied into Amazon RD",
        "correct": true
      },
      {
        "text": "Amazon EBS root device volumes are automatically deleted.",
        "correct": false
      },
      {
        "text": "Amazon EBS root device volumes remain in the database until you delete them.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You require the ability to analyze a customer's clickstream data on a website so they can do behavioral analysis. Your customer needs to know what sequence of pages and ads their customer clicked on. This data will be used in real time to modify the page layouts as customers click through the site to increase stickiness and advertising click-through. Which option meets the requirements for captioning and analyzing this data?",
    "options": [
      {
        "text": "Log clicks in weblogs by URL store to Amazon S3, and then analyze with Elastic MapReduce.",
        "correct": false
      },
      {
        "text": "Push web clicks by session to Amazon Kinesis and analyze behavior using Kinesis workers.",
        "correct": true
      },
      {
        "text": "Write click events directly to Amazon Redshift and then analyze with SQL.",
        "correct": false
      },
      {
        "text": "Publish web clicks by session to an Amazon SQS queue men periodically drain these events to Amazon RDS and analyze with SQL.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What happens when you create a topic on Amazon SNS?",
    "options": [
      {
        "text": "The topic is created, and it has the name you specified for it.",
        "correct": false
      },
      {
        "text": "An ARN (Amazon Resource Name) is created.",
        "correct": true
      },
      {
        "text": "You can create a topic on Amazon SQS, not on Amazon SNS.",
        "correct": false
      },
      {
        "text": "This question doesn't make sense.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company needs to deploy virtual desktops to its customers in a virtual private cloud, leveraging existing security controls. Which set of AWS services and features will meet the company's requirements?",
    "options": [
      {
        "text": "Virtual Private Network connection. AWS Directory Services, and Classic link.",
        "correct": false
      },
      {
        "text": "Virtual Private Network connection. AWS Di rectory Services, and Amazon Workspaces.",
        "correct": false
      },
      {
        "text": "AWS Directory Service, Amazon Workspaces, and AWS Identity and Access Management.",
        "correct": true
      },
      {
        "text": "Amazon Elastic Compute Cloud, and AWS Identity and Access Management.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are designing a multi-platform web application for AWS. The application will run on EC2 instances and will be accessed from PCs, tablets and smart phones. Supported accessing platforms are Windows, macOS, iOS and Android. Separate sticky session and SSL certificate setups are required for different platform types. Which of the following describes the most cost effective and performance efficient architecture setup?",
    "options": [
      {
        "text": "Setup a hybrid architecture to handle session state and SSL certificates on-prem and separate EC2 Instance groups running web applications for different platform types running in a VPC.",
        "correct": false
      },
      {
        "text": "Set up one ELB for all platforms to distribute load among multiple instances under it. Each EC2 instance implements all functionality for a particular platform.",
        "correct": false
      },
      {
        "text": "Set up two ELBs. The first ELB handles SSL certificates for all platforms and the second ELB handles session stickiness for all platforms. For each ELB, run separate EC2 instance groups to handle the web application for each platform.",
        "correct": false
      },
      {
        "text": "Assign multiple ELBs to an EC2 instance or group of EC2 instances running the common components of the web application, one ELB for each platform type. Session stickiness and SSL termination are done at the ELBs.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company is deploying a two-tier, highly available web application to AWS. Which service provides durable storage for static content while utilizing lower Overall CPU resources for the web tier?",
    "options": [
      {
        "text": "Amazon EBS volume.",
        "correct": false
      },
      {
        "text": "Amazon S3.",
        "correct": true
      },
      {
        "text": "Amazon EC2 instance store.",
        "correct": false
      },
      {
        "text": "Amazon RD5 instance.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Select the incorrect statement.",
    "options": [
      {
        "text": "In Amazon EC2, the private IP addresses only returned to Amazon EC2 when the instance is stopped or terminated.",
        "correct": false
      },
      {
        "text": "In Amazon VPC, an instance retains its private IP addresses when the instance is stopped.",
        "correct": false
      },
      {
        "text": "In Amazon VPC, an instance does NOT retain its private IP addresses when the instance is stopped.",
        "correct": true
      },
      {
        "text": "In Amazon EC2, the private IP address is associated exclusive ly with the instance for its lifetime.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "An organization has a statutory requirement to protect the data at rest for data stored in EBS volumes. Which of the below mentioned options can the organization use to achieve data protection?",
    "options": [
      {
        "text": "Data replication.",
        "correct": false
      },
      {
        "text": "Data encryption.",
        "correct": false
      },
      {
        "text": "Data snapshot.",
        "correct": false
      },
      {
        "text": "All the options listed here.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A web design company currently runs several FTP servers that their 250 customers use to upload and download large graphic files. They wish to move this system to AWS to make it more scalable, but they wish to maintain customer privacy and keep costs to a minimum. What AWS architecture would you recommend?",
    "options": [
      {
        "text": "Ask their customers to use an S3 client instead of an FTP client. Create a single S3 bucket. Create an IAM user for each customer. Put the IAM Users in a Group that has an IAM policy that permits access to sub-directories within the bucket via use of the 'username' Policy variable.",
        "correct": true
      },
      {
        "text": "Create a single S3 bucket with Reduced Redundancy Storage turned on and ask their customers to use an S3 client instead of an FTP client. Create a bucket for each customer with a Bucket Policy that permits access only to that one customer.",
        "correct": false
      },
      {
        "text": "Create an auto-scaling group of FTP servers with a scaling policy to automatically scale-in when minimum network traffic on the auto-scaling group is below a given threshold. Load a central list of ftp users from S3 as part of the user Data startup script on each Instance.",
        "correct": false
      },
      {
        "text": "Create a single S3 bucket with Requester Pays turned on and ask their customers to use an S3 client instead of an FTP client. Create a bucket for each customer with a Bucket Policy that permits access only to that one customer.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Amazon RDS DB snapshots and automated backups are stored in:",
    "options": [
      {
        "text": "Amazon S3.",
        "correct": true
      },
      {
        "text": "Amazon ECS Volume.",
        "correct": false
      },
      {
        "text": "Amazon RDS.",
        "correct": false
      },
      {
        "text": "Amazon EMR.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Can Amazon S3 uploads resume on failure or do they need to restart?",
    "options": [
      {
        "text": "Restart from beginning.",
        "correct": false
      },
      {
        "text": "You can resume them, if you flag the 'resume on fai lure' option before uploading.",
        "correct": false
      },
      {
        "text": "Resume on failure.",
        "correct": true
      },
      {
        "text": "Depends on the file size.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Prior to the introduction of this function, the HA feature provided redundancy and performance, but required that a failed/lost group member be [...] reinstated.",
    "options": [
      {
        "text": "automatically.",
        "correct": false
      },
      {
        "text": "periodically.",
        "correct": false
      },
      {
        "text": "manually.",
        "correct": true
      },
      {
        "text": "continuously.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A company has a workflow that sends video files from their on-premise system to AWS for transcoding. They use EC2 worker instances that pull transcoding jobs from SQS. Why is SQS an appropriate service for this scenario?",
    "options": [
      {
        "text": "SQS guarantees the order of the messages.",
        "correct": false
      },
      {
        "text": "SQS synchronously provides transcoding output.",
        "correct": false
      },
      {
        "text": "SQS checks the health of the worker instances.",
        "correct": false
      },
      {
        "text": "SQS helps to facilitate horizontal scaling of encoding tasks.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which statement below best describes what thresholds you can set to trigger a CloudWatch Alarm?",
    "options": [
      {
        "text": "Set a target value and choose whether the alarm will trigger when the value is greater than (>), greater than or equal to (>=), less than (<), or less than or equal to (<=) that value.",
        "correct": true
      },
      {
        "text": "Thresholds need to be set in IAM not CloudWatch.",
        "correct": false
      },
      {
        "text": "Only default thresholds can be set you can't choose your own thresholds.",
        "correct": false
      },
      {
        "text": "Set a target value and choose whether the alarm will trigger when the value hits this threshold.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are designing a web application that stores static assets in an Amazon Simple Storage Service (S3) bucket. You expect this bucket to immediately receive over 150 PUT requests per second. What should you do to ensure optimal performance?",
    "options": [
      {
        "text": "Use multi-part upload.",
        "correct": true
      },
      {
        "text": "Add a random prefix to the key names.",
        "correct": false
      },
      {
        "text": "Amazon S3 will automatically manage performance at this scale.",
        "correct": false
      },
      {
        "text": "Use a predictable naming scheme, such as sequential numbers or date time sequences, in the key names.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "What does Amazon EC2 provide?",
    "options": [
      {
        "text": "Virtual servers in the Cloud.",
        "correct": true
      },
      {
        "text": "A platform to run code (Java, PHP, Python), paying on an hourly basis.",
        "correct": false
      },
      {
        "text": "Computer Clusters in the Cloud.",
        "correct": false
      },
      {
        "text": "Physical servers, remotely managed by the customer.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A customer has a single 3-TB volume on-premises that is used to hold a large repository of images and print layout files. This repository is growing at 500 GB a year and must be presented as a single logical volume. The customer is becoming increasingly constrained with their local storage capacity and wants an off-site backup of this data, while maintaining low-latency access to their frequently accessed data. Which AWS Storage Gateway configuration meets the customer requirements?",
    "options": [
      {
        "text": "Gateway-Cached volumes with snapshots scheduled to Amazon S3.",
        "correct": false
      },
      {
        "text": "Gateway-Stored volumes with snapshots scheduled to Amazon S3.",
        "correct": false
      },
      {
        "text": "Gateway-Virtual Tape Library with snapshots to Amazon S3.",
        "correct": false
      },
      {
        "text": "Gateway-Virtual Tape Library with snapshots to Amazon Glacier.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are architecting an auto-scalable batch processing system using video processing pipelines and Amazon Simple Queue Service (Amazon SQS) for a customer. You are unsure of the limitations of SQS and need to find out. What do you think is a correct statement about the limitations of Amazon SQS?",
    "options": [
      {
        "text": "It supports an unlimited number of queues but a limited number of messages per queue for each user but automatically deletes messages that have been in the queue for more than 4 weeks.",
        "correct": false
      },
      {
        "text": "It supports an unlimited number of queues and unlimited number of messages per queue for each user but automatically deletes messages that have been in the queue for more than 4 days.",
        "correct": true
      },
      {
        "text": "It supports an unlimited number of queues but a limited number of messages per queue for each user but automatically deletes messages that have been in the queue for more than 4 days.",
        "correct": false
      },
      {
        "text": "It supports an unlimited number of queues and unlimited number of messages per queue for each user but automatically deletes messages that have been in the queue for more than 4 weeks.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Which Amazon service can I use to define a virtual network that closely resembles a traditional data center?",
    "options": [
      {
        "text": "Amazon VPC.",
        "correct": true
      },
      {
        "text": "Amazon Service Bus.",
        "correct": false
      },
      {
        "text": "Amazon EMR.",
        "correct": false
      },
      {
        "text": "Amazon RDS.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Select the correct set of options. These are the initial settings for the default security group:",
    "options": [
      {
        "text": "Allow no inbound traffic, Allow all outbound traffic and Allow instances associated with this security group to talk to each other.",
        "correct": true
      },
      {
        "text": "Allow all inbound traffic, Allow no outbound traffic and Allow instances associated with this security group to talk to each other.",
        "correct": false
      },
      {
        "text": "Allow no inbound traffic, Allow all outbound traffic and Does NOT allow instances associated with this security group to talk to each other.",
        "correct": false
      },
      {
        "text": "Al low all inbound traffic, Allow all outbound traffic and Does NOT allow instances associated with this security group to talk to each other.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You need to migrate a large amount of data into the cloud that you have stored on a hard disk and you decide that the best way to accomplish this is with AWS Import/Export and you mail the hard disk to AWS. Which of the following statements is incorrect in regards to AWS Import/Export?",
    "options": [
      {
        "text": "It can export from Amazon S3.",
        "correct": false
      },
      {
        "text": "It can Import to Amazon Glacier.",
        "correct": false
      },
      {
        "text": "It can export from Amazon Glacier.",
        "correct": true
      },
      {
        "text": "It can Import to Amazon EBS.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Can I control if and when MySQL based RDS Instance is upgraded to new supported versions?",
    "options": [
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "Only in VPC.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "If I have multiple Read Replicas for my master DB Instance and I promote one of them, what happens to the rest of the Read Replicas?",
    "options": [
      {
        "text": "The remaining Read Replicas will still replicate from the older master DB Instance.",
        "correct": true
      },
      {
        "text": "The remaining Read Replicas will be deleted.",
        "correct": false
      },
      {
        "text": "The remaining Read Replicas will be combined to one read replica.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A user is running a batch process which runs for 1 hour every day. Which of the below mentioned options is the right instance type and costing model in this case if the user performs the same task for the whole year?",
    "options": [
      {
        "text": "EBS backed instance with on-demand instance pricing.",
        "correct": true
      },
      {
        "text": "EBS backed instance with heavy utilized reserved instance pricing.",
        "correct": false
      },
      {
        "text": "EBS backed instance with low utilized reserved instance pricing.",
        "correct": false
      },
      {
        "text": "Instance store backed instance with spot instance pricing.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You are in the process of building an online gaming site for a client and one of the requirements is that it must be able to process vast amounts of data easily. Which AWS Service would be very helpful in processing all this data?",
    "options": [
      {
        "text": "Amazon S3.",
        "correct": false
      },
      {
        "text": "AWS Data Pipeline.",
        "correct": false
      },
      {
        "text": "AWS Direct Connect.",
        "correct": false
      },
      {
        "text": "Amazon EMR.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Your team has a tomcat-based Java application you need to deploy into development, test and production environments. After some research, you opt to use Elastic Beanstalk due to its tight integration with your developer tools and RDS due to its ease of management. Your QA team lead points out that you need to roll a sanitized set of production data into your environment on a nightly basis. Similarly, other software teams in your org want access to that same restored data via their EC2 instances in your VPC. The optimal setup for persistence and security that meets the above requirements would be the following:",
    "options": [
      {
        "text": "Create your RDS instance as part of your Elastic Beanstalk definition and alter its security group to allow access to it from hosts in your application subnets.",
        "correct": true
      },
      {
        "text": "Create your RDS instance separately and add its IP address to your application's DB connection strings in your code Alter its security group to allow access to it from hosts within your VPC's IP address block.",
        "correct": false
      },
      {
        "text": "Create your RDS instance separately and pass its DNS name to your app's DB connection string as an environment variable. Create a security group for client machines and add it as a valid source for DB traffic to the security group of the RDS instance itself.",
        "correct": false
      },
      {
        "text": "Create your RDS instance separately and pass its DNS name to your's DB connection string as an environment variable Alter its security group to allow access to It from hosts in your application subnets.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What are characteristics of Amazon S3? (Choose 2 answers)",
    "options": [
      {
        "text": "Amazon S3 allows you to store objects of virtually unlimited size.",
        "correct": false
      },
      {
        "text": "Amazon S3 offers Provisioned IOP.",
        "correct": false
      },
      {
        "text": "Amazon S3 allows you to store unlimited amounts of data.",
        "correct": true
      },
      {
        "text": "Amazon S3 should be used to host a relational database.",
        "correct": false
      },
      {
        "text": "Objects are directly accessible via a URL.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You need to set up a complex network infrastructure for your organization that will be reasonably easy to deploy, replicate, control, and track changes on. Which AWS service would be best to use to help you accomplish this?",
    "options": [
      {
        "text": "AWS Import/Export.",
        "correct": false
      },
      {
        "text": "AWS CloudFormation.",
        "correct": true
      },
      {
        "text": "Amazon Route 53.",
        "correct": false
      },
      {
        "text": "Amazon CloudWatch.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "How should the application use AWS credentials to access the S3 bucket securely?",
    "options": [
      {
        "text": "Use the AWS account access Keys the application retrieves the credentials from the source code of the application.",
        "correct": false
      },
      {
        "text": "Create an IAM user for the application with permissions that allow list access to the S3 bucket launch the instance as the IAM user and retrieve the IAM user's credentials from the EC2 instance user data.",
        "correct": false
      },
      {
        "text": "Create an IAM role for EC2 that allows list access to objects in the S3 bucket. Launch the instance with the role, and retrieve the role's credentials from the EC2 Instance metadata.",
        "correct": true
      },
      {
        "text": "Create an IAM user for the application with permissions that allow list access to the S3 bucket. The application retrieves the IAM user credentials from a temporary directory with permissions that allow read access only to the application user.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You are setting up a VPC and you need to set up a public subnet within that VPC. Which following requirement must be met for this subnet to be considered a public subnet?",
    "options": [
      {
        "text": "Subnet's traffic is not routed to an internet gateway but has its traffic routed to a virtual private gateway.",
        "correct": false
      },
      {
        "text": "Subnet's traffic is routed to an internet gateway.",
        "correct": true
      },
      {
        "text": "Subnet's traffic is not routed to an internet gateway.",
        "correct": false
      },
      {
        "text": "None of these answers can be considered a public subnet.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Is it possible to access your EBS snapshots?",
    "options": [
      {
        "text": "Yes, through the Amazon S3 APIs.",
        "correct": false
      },
      {
        "text": "Yes, through the Amazon EC2 APIs.",
        "correct": true
      },
      {
        "text": "No, EBS snapshots cannot be accessed; they can only be used to create a new EBS volume.",
        "correct": false
      },
      {
        "text": "EBS doesn't provide snapshots.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "How many types of block devices does Amazon EC2 support?",
    "options": [
      {
        "text": "4.",
        "correct": false
      },
      {
        "text": "5.",
        "correct": false
      },
      {
        "text": "2.",
        "correct": true
      },
      {
        "text": "1.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "SQL Server [...] store log ins and passwords in the master database.",
    "options": [
      {
        "text": "can be configured to but by default does not.",
        "correct": false
      },
      {
        "text": "doesn't.",
        "correct": false
      },
      {
        "text": "does.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are using an m1.small EC2 Instance with one 300GB EBS volume to host a relational database. You determined that write throughput to the database needs to be increased. Which of the following approaches can help achieve this? (Choose 2 answers)",
    "options": [
      {
        "text": "Use an array of EBS volumes.",
        "correct": true
      },
      {
        "text": "Enable Multi-AZ mode.",
        "correct": false
      },
      {
        "text": "Place the instance in an Auto Scaling Groups.",
        "correct": false
      },
      {
        "text": "Add an EBS volume and place into RAID 5.",
        "correct": false
      },
      {
        "text": "Increase the size of the EC2 Instance.",
        "correct": true
      },
      {
        "text": "Put the database behind an Elastic Load Balancer.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A user is hosting a website in the US West-1 region. The website has the highest client base from the Asia-Pacific (Singapore / Japan) region. The application is accessing data from S3 before serving it to client. Which of the below mentioned regions gives a better performance for S3 objects?",
    "options": [
      {
        "text": "Japan.",
        "correct": false
      },
      {
        "text": "Singapore.",
        "correct": false
      },
      {
        "text": "US East.",
        "correct": false
      },
      {
        "text": "US West-1.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You need to set up security for your VPC and you know that Amazon VPC provides two features that you can use to increase security for your VPC: Security groups and network access control lists (ACLs). You start to look into security groups first. Which statement below is incorrect in relation to security groups?",
    "options": [
      {
        "text": "Are stateful: Return traffic is automatically allowed, regardless of any rules.",
        "correct": false
      },
      {
        "text": "Evaluate all rules before deciding whether to allow traffic.",
        "correct": false
      },
      {
        "text": "Support allow rules and deny rules.",
        "correct": true
      },
      {
        "text": "Operate at the instance level (first layer of defense).",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Can a single EBS volume be attached to multiple EC2 instances at the same time?",
    "options": [
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": true
      },
      {
        "text": "Only for high-performance EBS volumes.",
        "correct": false
      },
      {
        "text": "Only when the instances are located in the US regions.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You are planning and configuring some EBS volumes for an application. In order to get the most performance out of your EBS volumes, you should attach them to an instance with enough [...] to support your volumes.",
    "options": [
      {
        "text": "redundancy.",
        "correct": false
      },
      {
        "text": "storage.",
        "correct": false
      },
      {
        "text": "bandwidth.",
        "correct": true
      },
      {
        "text": "memory.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "An organization has three separate AWS accounts, one each for development, testing, and production. The organization wants the testing team to have access to certain AWS resources in the production account. How can the organization achieve this?",
    "options": [
      {
        "text": "It is not possible to access resources of one account with another account.",
        "correct": false
      },
      {
        "text": "Create the IAM roles with cross account access.",
        "correct": true
      },
      {
        "text": "Create the IAM user in a test account, and allow it access to the production environment with the IAM policy.",
        "correct": false
      },
      {
        "text": "Create the IAM users with cross account access.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A benefits enrollment company is hosting a 3-tier web application running in a VPC on AWS which includes a NAT (Network Address Translation) instance in the public Web tier. There is enough provisioned capacity for the expected workload for the new fiscal year benefit enrollment period plus some extra overhead. Enrollment proceeds nicely for two days and then the web tier becomes unresponsive. Upon investigation using CloudWatch and other monitoring tools it is discovered that there is an extremely large and unanticipated amount of inbound traffic coming from a set of 15 specific IP addresses over port 80 from a country where the benefits company has no customers. The web tier instances are so overloaded that benefit enrollment administrators cannot even SSH into them. Which activity would be useful in defending against this attack?",
    "options": [
      {
        "text": "Create a custom route table associated with the web tier and block the attacking IP addresses from the IGW (Internet Gateway).",
        "correct": false
      },
      {
        "text": "Change the EIP (Elastic IP Address) of the NAT instance in the web tier subnet and update the Main Route Table with the new EIP.",
        "correct": false
      },
      {
        "text": "Create 15 Security Group rules to block the attacking IP addresses over port 80.",
        "correct": false
      },
      {
        "text": "Create an inbound NACL (Network Access control list) associated with the web tier subnet with deny rules to block the attacking IP addresses.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You launch an Amazon EC2 instance without an assigned AWS identity and Access Management (IAM) role. Later, you decide that the instance should be running with an IAM role. Which action must you take in order to have a running Amazon EC2 instance with an IAM role assigned to it?",
    "options": [
      {
        "text": "Create an image of the instance, and register the image with an IAM role assigned and an Amazon EBS volume mapping.",
        "correct": false
      },
      {
        "text": "Create a new IAM role with the same permissions as an existing IAM role, and assign it to the running instance.",
        "correct": false
      },
      {
        "text": "Create an image of the instance, add a new IAM role with the same permissions as the desired IAM role, and deregister the image with the new role assigned.",
        "correct": false
      },
      {
        "text": "Create an image of the instance, and use this image to launch a new instance with the desired IAM role assigned.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Does AWS Direct Connect allow you access to all Availability Zones within a Region?",
    "options": [
      {
        "text": "Depends on the type of connection.",
        "correct": true
      },
      {
        "text": "Yes.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "Only when there's just one Availability Zone in a region. If there are more than one, only one availability zone can be accessed directly.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What is the durability of S3 RRS?",
    "options": [
      {
        "text": "99.99%.",
        "correct": true
      },
      {
        "text": "99.95%.",
        "correct": false
      },
      {
        "text": "99.995%.",
        "correct": false
      },
      {
        "text": "99.999999999%.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "Your organization is in the business of architecting complex transactional databases. For a variety of reasons, this has been done on EBS. What is AWS's recommendation for customers who have architected databases using EBS for backups?",
    "options": [
      {
        "text": "Backups to Amazon S3 be performed through the database management system.",
        "correct": true
      },
      {
        "text": "Backups to AWS Storage Gateway be performed through the database management system.",
        "correct": false
      },
      {
        "text": "If you take regular snapshots no further backups are required.",
        "correct": false
      },
      {
        "text": "Backups to Amazon Glacier be performed through the database management system.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You need to create a load balancer in a VPC network that you are building. You can make your load balancer internal (private) or internet-facing (public). When you make your load balancer internal, a DNS name will be created, and it will contain the private IP address of the load balancer. An internal load balancer is not exposed to the internet. When you make your load balancer internet-facing, a DNS name will be created with the public IP address. If you want the Internet-facing load balancer to be connected to the Internet, where must this load balancer reside?",
    "options": [
      {
        "text": "The load balancer must reside in a subnet that is connected to the internet using the internet gateway.",
        "correct": true
      },
      {
        "text": "The load balancer must reside in a subnet that is not connected to the internet.",
        "correct": false
      },
      {
        "text": "The load balancer must not reside in a subnet that is connected to the internet.",
        "correct": false
      },
      {
        "text": "The load balancer must be completely outside of your IP.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "In the Amazon CloudWatch, which metric should I be checking to ensure that your DB Instance has enough free storage space?",
    "options": [
      {
        "text": "Free Storage.",
        "correct": false
      },
      {
        "text": "Free Storage Space.",
        "correct": true
      },
      {
        "text": "Free Storage Volume.",
        "correct": false
      },
      {
        "text": "Free DB Storage Space.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A web-startup runs its very successful social news application on Amazon EC2 with an Elastic Load Balancer, an Auto-Scaling group of Java/Tomcat application-servers, and DynamoDB as data store. The main web-application best runs on m2 x large instances since it is highly memory- bound Each new deployment requires semi-automated creation and testing of a new AMI for the application servers which takes quite a while and is therefore only done once per week. Recently, a new chat feature has been implemented in nodejs and waits to be integrated in the architecture. First tests show that the new component is CPU bound Because the company has some experience with using Chef, they decided to streamline the deployment process and use AWS OpsWorks as an application life cycle tool to simplify management of the application and reduce the deployment cycles. What configuration in AWS OpsWorks is necessary to integrate the new chat module in the most cost-efficient and flexible way?",
    "options": [
      {
        "text": "Create one AWS OpsWorks stack, create one AWS OpsWorks layer, create one custom recipe.",
        "correct": false
      },
      {
        "text": "Create one AWS OpsWorks stack create two AWS OpsWorks layers create one custom recipe.",
        "correct": false
      },
      {
        "text": "Create two AWS OpsWorks stacks create two AWS OpsWorks layers create one custom recipe.",
        "correct": true
      },
      {
        "text": "Create two AWS OpsWorks stacks create two AWS OpsWorks layers create two custom recipe.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A client needs you to import some existing infrastructure from a dedicated hosting provider to AWS to try and save on the cost of running his current website. He also needs an automated process that manages backups, software patching, automatic failure detection, and recovery. You are aware that his existing set up currently uses an Oracle database. Which of the following AWS databases would be best for accomplishing this task?",
    "options": [
      {
        "text": "Amazon RDS.",
        "correct": true
      },
      {
        "text": "Amazon Redshift.",
        "correct": false
      },
      {
        "text": "Amazon SimpleDB.",
        "correct": false
      },
      {
        "text": "Amazon ElastiCache.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user is currently building a website which will require a large number of instances in six months, when a demonstration of the new site will be given upon launch. Which of the below mentioned options allows the user to procure the resources beforehand so that they need not worry about infrastructure availability during the demonstration?",
    "options": [
      {
        "text": "Procure all the instances as reserved instances beforehand.",
        "correct": true
      },
      {
        "text": "Launch all the instances as part of the cluster group to ensure resource availability.",
        "correct": false
      },
      {
        "text": "Pre-warm all the instances one month prior to ensure resource availability.",
        "correct": false
      },
      {
        "text": "Ask AWS now to procure the dedicated instances in 6 months.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Amazon RDS creates an SSL certificate and installs the certificate on the DB Instance when Amazon RDS provisions the instance. These certificates are signed by a certificate authority. The [...] is stored at <https://rds.amazonaws.com/doc/rds-ssl-ca-cert.pem>.",
    "options": [
      {
        "text": "private key.",
        "correct": true
      },
      {
        "text": "foreign key.",
        "correct": false
      },
      {
        "text": "public key.",
        "correct": false
      },
      {
        "text": "protected key.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "What happens to data on an ephemeral volume of an EBS-backed EC2 instance if it is terminated or if it fails?",
    "options": [
      {
        "text": "Data is automatically copied to another volume.",
        "correct": false
      },
      {
        "text": "The volume snapshot is saved in S3.",
        "correct": false
      },
      {
        "text": "Data persists.",
        "correct": false
      },
      {
        "text": "Data is deleted.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "You manually launch a NAT AMI in a public subnet. The network is properly configured. Security groups and network access control lists are properly configured. Instances in a private subnet can access the NAT. The NAT can access the Internet. However, private instances cannot access the Internet. What additional step is required to allow access from the private instances?",
    "options": [
      {
        "text": "Enable Source/Destination Check on the private Instances.",
        "correct": false
      },
      {
        "text": "Enable Source/Destination Check on the NAT instance.",
        "correct": true
      },
      {
        "text": "Disable Source/Destination Check on the private instances.",
        "correct": false
      },
      {
        "text": "Disable Source/Destination Check on the NAT instance.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "You have just discovered that you can upload your objects to Amazon S3 using Multipart Upload API. You start to test it out but are unsure of the benefits that it would provide. Which of the following is not a benefit of using multipart uploads?",
    "options": [
      {
        "text": "You can begin an upload before you know the final object size.",
        "correct": false
      },
      {
        "text": "Quick recovery from any network issues.",
        "correct": false
      },
      {
        "text": "Pause and resume object uploads.",
        "correct": false
      },
      {
        "text": "It's more secure than normal upload.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "To help you manage your Amazon EC2 instances, images, and other Amazon EC2 resources, you can assign your own metadata to each resource in the form of [...].",
    "options": [
      {
        "text": "special filters.",
        "correct": false
      },
      {
        "text": "functions.",
        "correct": false
      },
      {
        "text": "tags.",
        "correct": true
      },
      {
        "text": "wildcards.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Do the Amazon EBS volumes persist independently from the running life of an Amazon EC2 instance?",
    "options": [
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "Only if instructed to when created.",
        "correct": false
      },
      {
        "text": "Yes.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "If I write the below command, what does it do? ec2-run ami-e3a5408a -n 20 -g appserver",
    "options": [
      {
        "text": "Start twenty instances as members of appserver group.",
        "correct": true
      },
      {
        "text": "Creates 20 rules in the security group named appserver.",
        "correct": false
      },
      {
        "text": "Terminate twenty instances as members of appserver group.",
        "correct": false
      },
      {
        "text": "Start 20 security groups.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company is deploying a new two-tier web application in AWS. The company has limited staff and requires high availability, and the application requires complex queries and table joins. Which configuration provides the solution for the company's requirements?",
    "options": [
      {
        "text": "MySQL Installed on two Amazon EC2 Instances in a single Availability Zone.",
        "correct": false
      },
      {
        "text": "Amazon RDS for MySQL with Multi-AZ.",
        "correct": true
      },
      {
        "text": "Amazon ElastiCache",
        "correct": false
      },
      {
        "text": "Amazon DynamoDB.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "In order to optimize performance for a compute cluster that requires low inter-node latency, which of the following feature should you use?",
    "options": [
      {
        "text": "Multiple Availability Zones.",
        "correct": false
      },
      {
        "text": "AWS Direct Connect.",
        "correct": false
      },
      {
        "text": "EC2 Dedicated Instances.",
        "correct": false
      },
      {
        "text": "Placement Groups.",
        "correct": true
      },
      {
        "text": "VPC private subnets.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "Regarding the attaching of ENI to an instance, what does 'warm attach' refer to?",
    "options": [
      {
        "text": "Attaching an ENI to an instance when it is stopped.",
        "correct": true
      },
      {
        "text": "This question doesn't make sense.",
        "correct": false
      },
      {
        "text": "Attaching an ENI to an instance when it is running.",
        "correct": false
      },
      {
        "text": "Attaching an ENI to an instance during the launch process.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Can I attach more than one policy to a particular entity?",
    "options": [
      {
        "text": "Yes always.",
        "correct": true
      },
      {
        "text": "Only if within GovCloud.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "Only if within VPC.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "By default, when an EBS volume is attached to a Windows instance, it may show up as any drive letter on the instance. You can change the settings of the [...] Service to set the drive letters of the EBS volumes per your specifications.",
    "options": [
      {
        "text": "EBS Config Service.",
        "correct": false
      },
      {
        "text": "AMI Config Service.",
        "correct": false
      },
      {
        "text": "EC2 Config Service.",
        "correct": true
      },
      {
        "text": "EC2-AMI Config Service.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "Select the correct set of steps for exposing the snapshot only to specific AWS accounts.",
    "options": [
      {
        "text": "Select public for all the accounts and check mark t hose accounts with whom you want to expose the snapshots and cl ick save.",
        "correct": false
      },
      {
        "text": "Select Private, enter the IDs of t hose AWS accounts, and click Save.",
        "correct": false
      },
      {
        "text": "Select Public, enter the IDs of those AWS accounts, and click Save.",
        "correct": true
      },
      {
        "text": "Select Public, mark the IDs of those AWS accounts as private, and click Save.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "How can you apply more than 100 rules to an Amazon EC2-Classic?",
    "options": [
      {
        "text": "By adding more security groups.",
        "correct": false
      },
      {
        "text": "You need to create a default security group specifying your required rules if you need to use more than 100 rules per security group.",
        "correct": false
      },
      {
        "text": "By default the Amazon EC2 security groups support 500 rules.",
        "correct": false
      },
      {
        "text": "You can't add more than 100 rules to security groups for an Amazon EC2 instance.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user has created an ELB with Auto Scaling. Which of the below mentioned offerings from ELB helps the user to stop sending new requests traffic from the load balancer to the EC2 instance when the instance is being deregistered while continuing in-flight requests?",
    "options": [
      {
        "text": "ELB sticky session.",
        "correct": false
      },
      {
        "text": "ELB deregistration check.",
        "correct": false
      },
      {
        "text": "ELB auto registration Off.",
        "correct": false
      },
      {
        "text": "ELB connection draining.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What can I access by visiting the URL: http://status.aws.amazon.com/?",
    "options": [
      {
        "text": "Amazon Cloud Watch.",
        "correct": false
      },
      {
        "text": "Status of the Amazon RDS DB.",
        "correct": false
      },
      {
        "text": "AWS Service Health Dashboard.",
        "correct": true
      },
      {
        "text": "AWS Cloud Monitor.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "In Route 53, what does a Hosted Zone refer to?",
    "options": [
      {
        "text": "A hosted zone is a collection of geographical load balancing rules for Route 53.",
        "correct": false
      },
      {
        "text": "A hosted zone is a collection of resource record sets hosted by Route 53.",
        "correct": true
      },
      {
        "text": "A hosted zone is a selection of specific resource record sets hosted by CloudFront for distribution to Route 53.",
        "correct": false
      },
      {
        "text": "A hosted zone is the Edge Location that hosts the Route 53 records for a user.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A user is launching an EC2 instance in the US East region. Which of the below mentioned options is recommended by AWS with respect to the selection of the Availability Zone?",
    "options": [
      {
        "text": "Always select the AZ while launching an instance.",
        "correct": false
      },
      {
        "text": "Always select the US-East-1-a zone for HA.",
        "correct": false
      },
      {
        "text": "Do not select the AZ; instead let AWS select the AZ.",
        "correct": true
      },
      {
        "text": "The user can never select the Availability Zone while launching an instance.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "ec2-revoke RevokeSecurityGroup Ingress",
    "options": [
      {
        "text": "Removes one or more security groups from a rule.",
        "correct": false
      },
      {
        "text": "Removes one or more security groups from an Amazon EC2 instance.",
        "correct": false
      },
      {
        "text": "Removes one or more rules from a security group.",
        "correct": true
      },
      {
        "text": "Removes a security group from our account.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "Select the correct statement.",
    "options": [
      {
        "text": "You don't need not specify the resource identifier while stopping a resource.",
        "correct": false
      },
      {
        "text": "You can terminate, stop, or delete a resource based solely on its tags.",
        "correct": false
      },
      {
        "text": "You can't terminate, stop, or delete a resource based solely on its tags.",
        "correct": true
      },
      {
        "text": "You don't need to specify the resource identifier while terminating a resource.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What is the time period with which metric data is sent to CloudWatch when detailed monitoring is enabled on an Amazon EC2 instance?",
    "options": [
      {
        "text": "15 minutes.",
        "correct": false
      },
      {
        "text": "5 minutes.",
        "correct": false
      },
      {
        "text": "1 minute.",
        "correct": true
      },
      {
        "text": "45 seconds.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A large real-estate brokerage is exploring the option of adding a cost-effective location based alert to their existing mobile application. The application backend infrastructure currently runs on AWS. Users who opt in to this service will receive alerts on their mobile device regarding real-estate offers in proximity to their location. For the alerts to be relevant delivery time needs to be in the low minute count. The existing mobile app has 5 million users across the US. Which one of the following architectural suggestions would you make to the customer?",
    "options": [
      {
        "text": "The mobile application will submit its location to a web service endpoint utilizing Elastic Load Balancing and EC2 instances. DynamoDB will be used to store and retrieve relevant offers. EC2 instances will communicate with mobile carriers/device providers to push alerts back to mobile application.",
        "correct": true
      },
      {
        "text": "Use AWS DirectConnect or VPN to establish connectivity with mobile carriers. EC2 instances will receive the mobile applications' location through carrier connection. RDS will be used to store and relevant offers. EC2 instances will communicate with mobile carriers to push alerts back to the mobile application.",
        "correct": false
      },
      {
        "text": "The mobile application will send device location using SQS. EC2 instances will retrieve the relevant offers from DynamoDB. AWS Mobile Push will be used to send offers to the mobile application.",
        "correct": false
      },
      {
        "text": "The mobile application will send device location using AWS Mobile Push. EC2 instances will retrieve the relevant offers from DynamoDB. EC2 instances will communicate with mobile carriers/device providers to push alerts back to the mobile application.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "You are running PostgreSQL on Amazon RDS and it seems to be all running smoothly deployed in one Availability Zone. A database administrator asks you if DB instances running PostgreSQL support Multi-AZ deployments. What would be a correct response to this question?",
    "options": [
      {
        "text": "Yes.",
        "correct": true
      },
      {
        "text": "Yes but only for small db instances.",
        "correct": false
      },
      {
        "text": "No.",
        "correct": false
      },
      {
        "text": "Yes but you need to request the service from AWS.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What is the data model of DynamoDB?",
    "options": [
      {
        "text": "Since DynamoDB is schema-less, there is no data model.",
        "correct": false
      },
      {
        "text": "'Items', with Keys and one or more Attribute; and 'Attribute', with Name and Value.",
        "correct": false
      },
      {
        "text": "'Table', a collection of Items; 'Items', with Keys and one or more Attribute; and 'Attribute', with Name and Value.",
        "correct": true
      },
      {
        "text": "'Database', which is a set of 'Tables', which is a set of 'Items', which is a set of 'Attributes'.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "What is a placement group in Amazon EC2?",
    "options": [
      {
        "text": "It is a group of EC2 instances within a single Availability Zone.",
        "correct": true
      },
      {
        "text": "It the edge location of your web content.",
        "correct": false
      },
      {
        "text": "It is the AWS region where you run the EC2 instance of your web content.",
        "correct": false
      },
      {
        "text": "It is a group used to span multiple Availability Zones.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A company is running an SMB file server in its data center. The file server stores large files that are accessed frequently for the first few days after the files are created. After 7 days the files are rarely accessed. The total data size is increasing and is close to the company's total storage capacity. A solutions architect must increase the company's available storage space without losing low-latency access to the most recently accessed files. The solutions architect must also provide file lifecycle management to avoid future storage issues. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Use AWS DataSync to copy data that is older than 7 days from the SMB file server to AWS.",
        "correct": false
      },
      {
        "text": "Create an Amazon S3 File Gateway to extend the company's storage space. Create an S3 Lifecycle policy to transition the data to S3 Glacier Deep Archive after 7 days.",
        "correct": false
      },
      {
        "text": "Create an Amazon FSx for Windows File Server file system to extend the company's storage space.",
        "correct": false
      },
      {
        "text": "Install a utility on each user's computer to access Amazon S3. Create an S3 Lifecycle policy to transition the data to S3 Glacier Flexible Retrieval after 7 days.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A large company wants to provide its globally located developers separate, limited size, managed PostgreSQL databases for development purposes. The databases will be low volume. The developers need the databases only when they are actively working. Which solution will meet these requirements MOST cost-effectively?",
    "options": [
      {
        "text": "Give the developers the ability to launch separate Amazon Aurora instances. Set up a process to shut down Aurora instances at the end of the workday and to start Aurora instances at the beginning of the next workday.",
        "correct": false
      },
      {
        "text": "Develop an AWS Service Catalog product that enforces size restrictions for launching Amazon Aurora instances. Give the developers access to launch the product when they need a development database.",
        "correct": false
      },
      {
        "text": "Create an Amazon Aurora Serverless cluster. Develop an AWS Service Catalog product to launch databases in the cluster with the default capacity settings. Grant the developers access to the product.",
        "correct": true
      },
      {
        "text": "Monitor AWS Trusted Advisor checks for idle Amazon RDS databases. Create a process to terminate identified idle RDS databases.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A company is building a web application that serves a content management system. The content management system runs on Amazon EC2 instances behind an Application Load Balancer (ALB). The EC2 instances run in an Auto Scaling group across multiple Availability Zones. Users are constantly adding and updating files, blogs, and other website assets in the content management system. A solutions architect must implement a solution in which all the EC2 instances share up-to-date website content with the least possible lag time. Which solution meets these requirements?",
    "options": [
      {
        "text": "Update the EC2 user data in the Auto Scaling group lifecycle policy to copy the website assets from the EC2 instance that was launched most recently. Configure the ALB to make changes to the website assets only in the newest EC2 instance.",
        "correct": false
      },
      {
        "text": "Copy the website assets to an Amazon Elastic File System (Amazon EFS) file system. Configure each EC2 instance to mount the EFS file system locally. Configure the website hosting application to reference the website assets that are stored in the EFS file system.",
        "correct": true
      },
      {
        "text": "Copy the website assets to an Amazon S3 bucket. Ensure that each EC2 instance downloads the website assets from the S3 bucket to the attached Amazon Elastic Block Store (Amazon EBS) volume. Run the S3 sync command once each hour to keep files up to date.",
        "correct": false
      },
      {
        "text": "Restore an Amazon Elastic Block Store (Amazon EBS) snapshot with the website assets. Attach the EBS snapshot as a secondary EBS volume when a new EC2 instance is launched. Configure the website hosting application to reference the website assets that are stored in the secondary EBS volume.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company's web application consists of multiple Amazon EC2 instances that run behind an Application Load Balancer in a VPC. An Amazon RDS for MySQL DB instance contains the data. The company needs the ability to automatically detect and respond to suspicious or unexpected behavior in its AWS environment. The company already has added AWS WAF to its architecture. What should a solutions architect do next to protect against threats?",
    "options": [
      {
        "text": "Use Amazon GuardDuty to perform threat detection. Configure Amazon EventBridge (Amazon CloudWatch Events) to filter for GuardDuty findings and to invoke an AWS Lambda function to adjust the AWS WAF rules.",
        "correct": true
      },
      {
        "text": "Use AWS Firewall Manager to perform threat detection. Configure Amazon EventBridge (Amazon CloudWatch Events) to filter for Firewall Manager findings and to invoke an AWS Lambda function to adjust the AWS WAF web ACL.",
        "correct": false
      },
      {
        "text": "Use Amazon Inspector to perform threat detection and to update the AWS WAF rules. Create a VPC network ACL to limit access to the web application.",
        "correct": false
      },
      {
        "text": "Use Amazon Macie to perform threat detection and to update the AWS WAF rules. Create a VPC network ACL to limit access to the web application.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company is planning to run a group of Amazon EC2 instances that connect to an Amazon Aurora database. The company has built an AWS CloudFormation template to deploy the EC2 instances and the Aurora DB cluster. The company wants to allow the instances to authenticate to the database in a secure way. The company does not want to maintain static database credentials. Which solution meets these requirements with the LEAST operational effort?",
    "options": [
      {
        "text": "Create a database user with a user name and password. Add parameters for the database user name and password to the CloudFormation template. Pass the parameters to the EC2 instances when the instances are launched.",
        "correct": false
      },
      {
        "text": "Create a database user with a user name and password. Store the user name and password in AWS Systems Manager Parameter Store. Configure the EC2 instances to retrieve the database credentials from Parameter Store.",
        "correct": false
      },
      {
        "text": "Configure the DB cluster to use IAM database authentication. Create a database user to use with IAM authentication. Associate a role with the EC2 instances to allow applications on the instances to access the database.",
        "correct": true
      },
      {
        "text": "Configure the DB cluster to use IAM database authentication with an IAM user. Create a database user that has a name that matches the IAM user. Associate the IAM user with the EC2 instances to allow applications on the instances to access the database.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company wants to configure its Amazon CloudFront distribution to use SSL/TLS certificates. The company does not want to use the default domain name for the distribution. Instead, the company wants to use a different domain name for the distribution. Which solution will deploy the certificate without incurring any additional costs?",
    "options": [
      {
        "text": "Request an Amazon issued private certificate from AWS Certificate Manager (ACM) in the us-east-1 Region.",
        "correct": false
      },
      {
        "text": "Request an Amazon issued private certificate from AWS Certificate Manager (ACM) in the us-west-1 Region.",
        "correct": false
      },
      {
        "text": "Request an Amazon issued public certificate from AWS Certificate Manager (ACM) in the us-east-1 Region.",
        "correct": true
      },
      {
        "text": "Request an Amazon issued public certificate from AWS Certificate Manager (ACM) in the us-west-1 Region.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company creates operations data and stores the data in an Amazon S3 bucket. For the company's annual audit, an external consultant needs to access an annual report that is stored in the S3 bucket. The external consultant needs to access the report for 7 days. The company must implement a solution to allow the external consultant access to only the report. Which solution will meet these requirements with the MOST operational efficiency?",
    "options": [
      {
        "text": "Create a new S3 bucket that is configured to host a public static website. Migrate the operations data to the new S3 bucket. Share the S3 website URL with the external consultant.",
        "correct": false
      },
      {
        "text": "Enable public access to the S3 bucket for 7 days. Remove access to the S3 bucket when the external consultant completes the audit.",
        "correct": false
      },
      {
        "text": "Create a new IAM user that has access to the report in the S3 bucket. Provide the access keys to the external consultant. Revoke the access keys after 7 days.",
        "correct": false
      },
      {
        "text": "Generate a presigned URL that has the required access to the location of the report on the S3 bucket. Share the presigned URL with the external consultant.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company plans to run a high performance computing (HPC) workload on Amazon EC2 Instances. The workload requires low-latency network performance and high network throughput with tightly coupled node-to-node communication. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Configure the EC2 instances to be part of a cluster placement group.",
        "correct": true
      },
      {
        "text": "Launch the EC2 instances with Dedicated Instance tenancy.",
        "correct": false
      },
      {
        "text": "Launch the EC2 instances as Spot Instances.",
        "correct": false
      },
      {
        "text": "Configure an On-Demand Capacity Reservation when the EC2 instances are launched.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A company has primary and secondary data centers that are 500 miles (804.7 km) apart and interconnected with high-speed fiber-optic cable. The company needs a highly available and secure network connection between its data centers and a VPC on AWS for a mission-critical workload. A solutions architect must choose a connection solution that provides maximum resiliency. Which solution meets these requirements?",
    "options": [
      {
        "text": "Two AWS Direct Connect connections from the primary data center terminating at two Direct Connect locations on two separate devices.",
        "correct": false
      },
      {
        "text": "A single AWS Direct Connect connection from each of the primary and secondary data centers terminating at one Direct Connect location on the same device.",
        "correct": false
      },
      {
        "text": "Two AWS Direct Connect connections from each of the primary and secondary data centers terminating at two Direct Connect locations on two separate devices.",
        "correct": true
      },
      {
        "text": "A single AWS Direct Connect connection from each of the primary and secondary data centers terminating at one Direct Connect location on two separate devices.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company runs several Amazon RDS for Oracle On-Demand DB instances that have high utilization. The RDS DB instances run in member accounts that are in an organization in AWS Organizations. The company's finance team has access to the organization's management account and member accounts. The finance team wants to find ways to optimize costs by using AWS Trusted Advisor. Which combination of steps will meet these requirements? (Choose two.)",
    "options": [
      {
        "text": "Use the Trusted Advisor recommendations in the management account.",
        "correct": true
      },
      {
        "text": "Use the Trusted Advisor recommendations in the member accounts where the RDS DB instances are running.",
        "correct": false
      },
      {
        "text": "Review the Trusted Advisor checks for Amazon RDS Reserved Instance Optimization.",
        "correct": true
      },
      {
        "text": "Review the Trusted Advisor checks for Amazon RDS Idle DB Instances.",
        "correct": false
      },
      {
        "text": "Review the Trusted Advisor checks for compute optimization. Crosscheck the results by using AWS Compute Optimizer.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A solutions architect is creating an application. The application will run on Amazon EC2 instances in private subnets across multiple Availability Zones in a VPC. The EC2 instances will frequently access large files that contain confidential information. These files are stored in Amazon S3 buckets for processing. The solutions architect must optimize the network architecture to minimize data transfer costs. What should the solutions architect do to meet these requirements?",
    "options": [
      {
        "text": "Create a gateway endpoint for Amazon S3 in the VPC. In the route tables for the private subnets, add an entry for the gateway endpoint.",
        "correct": true
      },
      {
        "text": "Create a single NAT gateway in a public subnet. In the route tables for the private subnets, add a default route that points to the NAT gateway.",
        "correct": false
      },
      {
        "text": "Create an AWS PrivateLink interface endpoint for Amazon S3 in the VPC. In the route tables for the private subnets, add an entry for the interface endpoint.",
        "correct": false
      },
      {
        "text": "Create one NAT gateway for each Availability Zone in public subnets. In each of the route tables for the private subnets, add a default route that points to the NAT gateway in the same Availability Zone.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company wants to relocate its on-premises MySQL database to AWS. The database accepts regular imports from a client-facing application, which causes a high volume of write operations. The company is concerned that the amount of traffic might be causing performance issues within the application. How should a solutions architect design the architecture on AWS?",
    "options": [
      {
        "text": "Provision an Amazon RDS for MySQL DB instance with Provisioned IOPS SSD storage. Monitor write operation metrics by using Amazon CloudWatch. Adjust the provisioned IOPS if necessary.",
        "correct": true
      },
      {
        "text": "Provision an Amazon RDS for MySQL DB instance with General Purpose SSD storage. Place an Amazon ElastiCache cluster in front of the DB instance. Configure the application to query ElastiCache instead.",
        "correct": false
      },
      {
        "text": "Provision an Amazon DocumentDB (with MongoDB compatibility) instance with a memory optimized instance type. Monitor Amazon CloudWatch for performance-related issues. Change the instance class if necessary.",
        "correct": false
      },
      {
        "text": "Provision an Amazon Elastic File System (Amazon EFS) file system in General Purpose performance mode. Monitor Amazon CloudWatch for IOPS bottlenecks. Change to Provisioned Throughput performance mode if necessary.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A company runs an application in the AWS Cloud that generates sensitive archival data files. The company wants to rearchitect the application's data storage. The company wants to encrypt the data files and to ensure that third parties do not have access to the data before the data is encrypted and sent to AWS. The company has already created an Amazon S3 bucket. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Configure the S3 bucket to use client-side encryption with an Amazon S3 managed encryption key. Configure the application to use the S3 bucket to store the archival files.",
        "correct": false
      },
      {
        "text": "Configure the S3 bucket to use server-side encryption with AWS KMS keys (SSE-KMS). Configure the application to use the S3 bucket to store the archival files.",
        "correct": false
      },
      {
        "text": "Configure the S3 bucket to use dual-layer server-side encryption with AWS KMS keys (SSE-KMS). Configure the application to use the S3 bucket to store the archival files.",
        "correct": false
      },
      {
        "text": "Configure the application to use client-side encryption with a key stored in AWS Key Management Service (AWS KMS). Configure the application to store the archival files in the S3 bucket.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company uses Amazon RDS with default backup settings for its database tier. The company needs to make a daily backup of the database to meet regulatory requirements. The company must retain the backups for 30 days. Which solution will meet these requirements with the LEAST operational overhead?",
    "options": [
      {
        "text": "Write an AWS Lambda function to create an RDS snapshot every day.",
        "correct": false
      },
      {
        "text": "Modify the RDS database to have a retention period of 30 days for automated backups.",
        "correct": true
      },
      {
        "text": "Use AWS Systems Manager Maintenance Windows to modify the RDS backup retention period.",
        "correct": false
      },
      {
        "text": "Create a manual snapshot every day by using the AWS CLI. Modify the RDS backup retention period.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company is running a multi-tier web application on AWS. The application runs its database tier on Amazon Aurora MySQL. The application and database tiers are in the us-east-1 Region. A database administrator who regularly monitors the Aurora DB cluster finds that an intermittent increase in read traffic is creating high CPU utilization on the read replica and causing increased read latency of the application. What should a solutions architect do to improve read scalability?",
    "options": [
      {
        "text": "Reboot the Aurora DB cluster.",
        "correct": false
      },
      {
        "text": "Create a cross-Region read replica",
        "correct": false
      },
      {
        "text": "Increase the instance class of the read replica.",
        "correct": false
      },
      {
        "text": "Configure Aurora Auto Scaling for the read replica.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A company that runs its application on AWS uses an Amazon Aurora DB cluster as its database. During peak usage hours when multiple users access and read the data, the monitoring system shows degradation of database performance for write queries. The company wants to increase the scalability of the application to meet peak usage demands. Which solution will meet these requirements MOST cost effectively?",
    "options": [
      {
        "text": "Create a second Aurora DB cluster. Configure a copy job to replicate the users' data to the new database. Update the application to use the second database to read the data.",
        "correct": false
      },
      {
        "text": "Create an Amazon DynamoDB Accelerator (DAX) cluster in front of the existing Aurora DB cluster. Update the application to use the DAX cluster for read-only queries. Write data directly to the Aurora DB cluster.",
        "correct": false
      },
      {
        "text": "Create an Aurora read replica in the existing Aurora DB cluster. Update the application to use the replica endpoint for read only queries and to use the cluster endpoint for write queries.",
        "correct": true
      },
      {
        "text": "Create an Amazon Redshift cluster. Copy the users' data to the Redshift cluster. Update the application to connect to the Redshift cluster and to perform read-only queries on the Redshift cluster.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A company's near-real-time streaming application is running on AWS. As the data is ingested, a job runs on the data and takes 30 minutes to complete. The workload frequently experiences high latency due to large amounts of incoming data. A solutions architect needs to design a scalable and serverless solution to enhance performance. Which combination of steps should the solutions architect take? (Choose two.)",
    "options": [
      {
        "text": "Use Amazon Kinesis Data Firehose to ingest the data.",
        "correct": true
      },
      {
        "text": "Use AWS Lambda with AWS Step Functions to process the data.",
        "correct": false
      },
      {
        "text": "Use AWS Database Migration Service (AWS DMS) to ingest the data.",
        "correct": false
      },
      {
        "text": "Use Amazon EC2 instances in an Auto Scaling group to process the data.",
        "correct": false
      },
      {
        "text": "Use AWS Fargate with Amazon Elastic Container Service (Amazon ECS) to process the data.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A company runs a web application on multiple Amazon EC2 instances in a VPC. The application needs to write sensitive data to an Amazon S3 bucket. The data cannot be sent over the public internet. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Create a gateway VPC endpoint for Amazon S3. Create a route in the VPC route table to the endpoint.",
        "correct": true
      },
      {
        "text": "Create an internal Network Load Balancer that has the S3 bucket as the target.",
        "correct": false
      },
      {
        "text": "Deploy the S3 bucket inside the VPC. Create a route in the VPC route table to the bucket.",
        "correct": false
      },
      {
        "text": "Create an AWS Direct Connect connection between the VPC and an S3 regional endpoint.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company runs its production workload on Amazon EC2 instances with Amazon Elastic Block Store (Amazon EBS) volumes. A solutions architect needs to analyze the current EBS volume cost and to recommend optimizations. The recommendations need to include estimated monthly saving opportunities. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Use Amazon Inspector reporting to generate EBS volume recommendations for optimization.",
        "correct": false
      },
      {
        "text": "Use AWS Systems Manager reporting to determine EBS volume recommendations for optimization.",
        "correct": false
      },
      {
        "text": "Use Amazon CloudWatch metrics reporting to determine EBS volume recommendations for optimization.",
        "correct": false
      },
      {
        "text": "Use AWS Compute Optimizer to generate EBS volume recommendations for optimization.",
        "correct": true
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A global company runs its workloads on AWS. The company's application uses Amazon S3 buckets across AWS Regions for sensitive data storage and analysis. The company stores millions of objects in multiple S3 buckets daily. The company wants to identify all S3 buckets that are not versioning-enabled. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Use AWS Config managed rule to identify S3 bucket that is not version controlled",
        "correct": false
      },
      {
        "text": "Use Amazon S3 Storage Lens to identify all S3 buckets that are not versioning-enabled across Regions.",
        "correct": true
      },
      {
        "text": "Enable IAM Access Analyzer for S3 to identify all S3 buckets that are not versioning-enabled across Regions.",
        "correct": false
      },
      {
        "text": "Create an S3 Multi-Region Access Point to identify all S3 buckets that are not versioning-enabled across Regions.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A company wants to enhance its ecommerce order-processing application that is deployed on AWS. The application must process each order exactly once without affecting the customer experience during unpredictable traffic surges. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Create an Amazon Simple Queue Service (Amazon SQS) FIFO queue. Put all the orders in the SQS queue. Configure an AWS Lambda function as the target to process the orders.",
        "correct": true
      },
      {
        "text": "Create an Amazon Simple Notification Service (Amazon SNS) standard topic. Publish all the orders to the SNS standard topic. Configure the application as a notification target.",
        "correct": false
      },
      {
        "text": "Create a flow by using Amazon AppFlow. Send the orders to the flow. Configure an AWS Lambda function as the target to process the orders.",
        "correct": false
      },
      {
        "text": "Configure AWS X-Ray in the application to track the order requests. Configure the application to process the orders by pulling the orders from Amazon CloudWatch.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company has two AWS accounts: Production and Development. There are code changes ready in the Development account to push to the Production account. In the alpha phase, only two senior developers on the development team need access to the Production account. In the beta phase, more developers might need access to perform testing as well. What should a solutions architect recommend?",
    "options": [
      {
        "text": "Create two policy documents using the AWS Management Console in each account. Assign the policy to developers who need access.",
        "correct": false
      },
      {
        "text": "Create an IAM role in the Development account. Give one IAM role access to the Production account. Allow developers to assume the role.",
        "correct": false
      },
      {
        "text": "Create an IAM role in the Production account with the trust policy that specifies the Development account. Allow developers to assume the role.",
        "correct": true
      },
      {
        "text": "Create an IAM group in the Production account and add it as a principal in the trust policy that specifies the Production account. Add developers to the group.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company wants to restrict access to the content of its web application. The company needs to protect the content by using authorization techniques that are available on AWS. The company also wants to implement a serverless architecture for authorization and authentication that has low login latency. The solution must integrate with the web application and serve web content globally. The application currently has a small user base, but the company expects the application's user base to increase. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Configure Amazon Cognito for authentication. Implement Lambda@Edge for authorization. Configure Amazon CloudFront to serve the web application globally.",
        "correct": true
      },
      {
        "text": "Configure AWS Directory Service for Microsoft Active Directory for authentication. Implement AWS Lambda for authorization. Use an Application Load Balancer to serve the web application globally.",
        "correct": false
      },
      {
        "text": "Configure Amazon Cognito for authentication. Implement AWS Lambda for authorization. Use Amazon S3 Transfer Acceleration to serve the web application globally.",
        "correct": false
      },
      {
        "text": "Configure AWS Directory Service for Microsoft Active Directory for authentication. Implement Lambda@Edge for authorization. Use AWS Elastic Beanstalk to serve the web application globally.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A development team uses multiple AWS accounts for its development, Staging, and production environments Team members have been launching large Amazon EC2 instances that are underutilized. A solutions architect must prevent large instances from being launched in all accounts. How can the solutions architect meet this requirement with the LEAST operational overhead?",
    "options": [
      {
        "text": "Update the IAM policies to deny the launch of large EC2 instances. Apply the policies to all users",
        "correct": false
      },
      {
        "text": "Define a resource in AWS Resource Access Manager that prevents the launch of large EC2 instances.",
        "correct": false
      },
      {
        "text": "Create an IAM role in each account that denies the launch of large EC2 instances. Grant the developers IAM group access to the role.",
        "correct": false
      },
      {
        "text": "Create an orgainization in AWS Organizations in the managment account with the default policy. Create a Service control prolicy that denies the launch of large  EC2 instances and apply to all aws accounts.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company has migrated a fleet of hundreds of on-premises virtual machines (VMs) to Amazon EC2 instances. The instances run a diverse fleet of Windows Server versions along with several Linux distributions. The company wants a solution that will automate inventory and updates of the operating systems. The company also needs a summary of common vulnerabilities of each instance for regular monthly reviews. What should a solutions architect recommend to meet these requirements?",
    "options": [
      {
        "text": "Set up AWS Systems Manager Patch Manager to manage all the EC2 instances. Configure AWS Security Hub to produce monthly reports.",
        "correct": false
      },
      {
        "text": "Set up AWS Systems Manager Patch Manager to manage all the EC2 instances. Deploy Amazon Inspector, and configure monthly reports.",
        "correct": true
      },
      {
        "text": "Set up AWS Shield Advanced, and configure monthly reports. Deploy AWS Config to automate patch installations on the EC2 instances.",
        "correct": false
      },
      {
        "text": "Set up Amazon GuardDuty in the account to monitor all EC2 instances. Deploy AWS Config to automate patch installations on the EC2 instances.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company hosts its application in the AWS Cloud. The application runs on Amazon EC2 instances behind an Elastic Load Balancer in an Auto Scaling group and with an Amazon DynamoDB table. The company wants to ensure the application can be made available in another AWS Region with minimal downtime. What should a solutions architect do to meet these requirements with the LEAST amount of downtime?",
    "options": [
      {
        "text": "Create an Auto Scaling group and a load balancer in the disaster recovery Region. Configure the DynamoDB table as a global table. Configure DNS failover to point to the new disaster recovery Region's load balancer.",
        "correct": true
      },
      {
        "text": "Create an AWS CloudFormation template to create EC2 instances, load balancers, and DynamoDB tables to be executed when needed. Configure DNS failover to point to the new disaster recovery Region's load balancer.",
        "correct": false
      },
      {
        "text": "Create an AWS CloudFormation template to create EC2 instances and a load balancer to be executed when needed. Configure the DynamoDB table as a global table. Configure DNS failover to point to the new disaster recovery Region's load balancer.",
        "correct": false
      },
      {
        "text": "Create an Auto Scaling group and load balancer in the disaster recovery Region. Configure the DynamoDB table as a global table. Create an Amazon CloudWatch alarm to trigger and AWS Lambda function that updates Amazon Route 53 pointing to the disaster recovery load balancer.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company runs an application on Amazon EC2 instances in a private subnet. The application needs to store and retrieve data in Amazon S3 buckets. According to regulatory requirements, the data must not travel across the public internet. What should a solutions architect do to meet these requirements MOST cost-effectively?",
    "options": [
      {
        "text": "Deploy a NAT gateway to access the S3 buckets.",
        "correct": false
      },
      {
        "text": "Deploy AWS Storage Gateway to access the S3 buckets.",
        "correct": false
      },
      {
        "text": "Deploy an S3 interface endpoint to access the S3 buckets.",
        "correct": false
      },
      {
        "text": "Deploy an S3 gateway endpoint to access the S3 buckets.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company hosts an application on Amazon EC2 instances that run in a single Availability Zone. The application is accessible by using the transport layer of the Open Systems Interconnection (OSI) model. The company needs the application architecture to have high availability. Which combination of steps will meet these requirements MOST cost-effectively? (Choose two.)",
    "options": [
      {
        "text": "Configure new EC2 instances in a different Availability Zone. Use Amazon Route 53 to route traffic to all instances.",
        "correct": false
      },
      {
        "text": "Configure a Network Load Balancer in front of the EC2 instances.",
        "correct": true
      },
      {
        "text": "Configure a Network Load Balancer for TCP traffic to the instances. Configure an Application Load Balancer for HTTP and HTTPS traffic to the instances.",
        "correct": false
      },
      {
        "text": "Create an Auto Scaling group for the EC2 instances. Configure the Auto Scaling group to use multiple Availability Zones. Configure the Auto Scaling group to run application health checks on the instances.",
        "correct": true
      },
      {
        "text": "Create an Amazon CloudWatch alarm. Configure the alarm to restart EC2 instances that transition to a stopped state.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company hosts its static website by using Amazon S3. The company wants to add a contact form to its webpage. The contact form will have dynamic server-side components for users to input their name, email address, phone number, and user message. The company anticipates that there will be fewer than 100 site visits each month. Which solution will meet these requirements MOST cost-effectively?",
    "options": [
      {
        "text": "Host the dynamic contact form in Amazon Elastic Container Service (Amazon ECS). Set up Amazon Simple Email Service (Amazon SES) to connect to a third-party email provider.",
        "correct": false
      },
      {
        "text": "Create an Amazon API Gateway endpoint that returns the contact form from an AWS Lambda function. Configure another Lambda function on the API Gateway to publish a message to an Amazon Simple Notification Service (Amazon SNS) topic.",
        "correct": true
      },
      {
        "text": "Host the website by using AWS Amplify Hosting for static content and dynamic content. Use server-side scripting to build the contact form. Configure Amazon Simple Queue Service (Amazon SQS) to deliver the message to the company.",
        "correct": false
      },
      {
        "text": "Migrate the website from Amazon S3 to Amazon EC2 instances that run Windows Server. Use Internet Information Services (IIS) for Windows Server to host the webpage. Use client-side scripting to build the contact form. Integrate the form with Amazon WorkMail.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A company uses AWS Organizations to create dedicated AWS accounts for each business unit to manage each business unit's account independently upon request. The root email recipient missed a notification that was sent to the root user email address of one account. The company wants to ensure that all future notifications are not missed. Future notifications must be limited to account administrators. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Configure the company's email server to forward notification email messages that are sent to the AWS account root user email address to all users in the organization.",
        "correct": false
      },
      {
        "text": "Configure all AWS account root user email addresses as distribution lists that go to a few administrators who can respond to alerts. Configure AWS account alternate contacts in the AWS Organizations console or programmatically.",
        "correct": true
      },
      {
        "text": "Configure all AWS account root user email messages to be sent to one administrator who is responsible for monitoring alerts and forwarding those alerts to the appropriate groups.",
        "correct": false
      },
      {
        "text": "Configure all existing AWS accounts and all newly created accounts to use the same root user email address. Configure AWS account alternate contacts in the AWS Organizations console or programmatically.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company runs an ecommerce application on AWS. Amazon EC2 instances process purchases and store the purchase details in an Amazon Aurora PostgreSQL DB cluster. Customers are experiencing application timeouts during times of peak usage. A solutions architect needs to rearchitect the application so that the application can scale to meet peak usage demands. Which combination of actions will meet these requirements MOST cost-effectively? (Choose two.)",
    "options": [
      {
        "text": "Configure an Auto Scaling group of new EC2 instances to retry the purchases until the processing is complete. Update the applications to connect to the DB cluster by using Amazon RDS Proxy.",
        "correct": true
      },
      {
        "text": "Configure the application to use an Amazon ElastiCache cluster in front of the Aurora PostgreSQL DB cluster.",
        "correct": false
      },
      {
        "text": "Update the application to send the purchase requests to an Amazon Simple Queue Service (Amazon SQS) queue. Configure an Auto Scaling group of new EC2 instances that read from the SQS queue.",
        "correct": true
      },
      {
        "text": "Configure an AWS Lambda function to retry the ticket purchases until the processing is complete.",
        "correct": false
      },
      {
        "text": "Configure an Amazon AP! Gateway REST API with a usage plan.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A company that uses AWS Organizations runs 150 applications across 30 different AWS accounts. The company used AWS Cost and Usage Report to create a new report in the management account. The report is delivered to an Amazon S3 bucket that is replicated to a bucket in the data collection account. The company's senior leadership wants to view a custom dashboard that provides NAT gateway costs each day starting at the beginning of the current month. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Share an Amazon QuickSight dashboard that includes the requested table visual. Configure QuickSight to use AWS DataSync to query the new report.",
        "correct": false
      },
      {
        "text": "Share an Amazon QuickSight dashboard that includes the requested table visual. Configure QuickSight to use Amazon Athena to query the new report.",
        "correct": true
      },
      {
        "text": "Share an Amazon CloudWatch dashboard that includes the requested table visual. Configure CloudWatch to use AWS DataSync to query the new report.",
        "correct": false
      },
      {
        "text": "Share an Amazon CloudWatch dashboard that includes the requested table visual. Configure CloudWatch to use Amazon Athena to query the new report.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A company is hosting a high-traffic static website on Amazon S3 with an Amazon CloudFront distribution that has a default TTL of 0 seconds. The company wants to implement caching to improve performance for the website. However, the company also wants to ensure that stale content is not served for more than a few minutes after a deployment. Which combination of caching methods should a solutions architect implement to meet these requirements? (Choose two.)",
    "options": [
      {
        "text": "Set the CloudFront default TTL to 2 minutes.",
        "correct": true
      },
      {
        "text": "Set a default TTL of 2 minutes on the S3 bucket.",
        "correct": false
      },
      {
        "text": "Add a Cache-Control private directive to the objects in Amazon S3.",
        "correct": false
      },
      {
        "text": "Create an AWS Lambda@Edge function to add an Expires header to HTTP responses. Configure the function to run on viewer response.",
        "correct": false
      },
      {
        "text": "Add a Cache-Control max-age directive of 24 hours to the objects in Amazon S3. On deployment, create a CloudFront invalidation to clear any changed files from edge caches.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A company uses Amazon EC2 instances and AWS Lambda functions to run its application. The company has VPCs with public subnets and private subnets in its AWS account. The EC2 instances run in a private subnet in one of the VPCs. The Lambda functions need direct network access to the EC2 instances for the application to work. The application will run for at least 1 year. The company expects the number of Lambda functions that the application uses to increase during that time. The company wants to maximize its savings on all application resources and to keep network latency between the services low. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Purchase an EC2 Instance Savings Plan Optimize the Lambda functions' duration and memory usage and the number of invocations. Connect the Lambda functions to the private subnet that contains the EC2 instances.",
        "correct": false
      },
      {
        "text": "Purchase an EC2 Instance Savings Plan Optimize the Lambda functions' duration and memory usage, the number of invocations, and the amount of data that is transferred. Connect the Lambda functions to a public subnet in the same VPC where the EC2 instances run.",
        "correct": false
      },
      {
        "text": "Purchase a Compute Savings Plan. Optimize the Lambda functions' duration and memory usage, the number of invocations, and the amount of data that is transferred. Connect the Lambda functions to the private subnet that contains the EC2 instances.",
        "correct": true
      },
      {
        "text": "Purchase a Compute Savings Plan. Optimize the Lambda functions' duration and memory usage, the number of invocations, and the amount of data that is transferred. Keep the Lambda functions in the Lambda service VPC.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company hosts a data lake on AWS. The data lake consists of data in Amazon S3 and Amazon RDS for PostgreSQL. The company needs a reporting solution that provides data visualization and includes all the data sources within the data lake. Only the company's management team should have full access to all the visualizations. The rest of the company should have only limited access. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Create an analysis in Amazon QuickSight. Connect all the data sources and create new datasets. Publish dashboards to visualize the data. Share the dashboards with the appropriate IAM roles.",
        "correct": true
      },
      {
        "text": "Create an analysis in Amazon QuickSight. Connect all the data sources and create new datasets. Publish dashboards to visualize the data. Share the dashboards with the appropriate users and groups.",
        "correct": false
      },
      {
        "text": "Create an AWS Glue table and crawler for the data in Amazon S3. Create an AWS Glue extract, transform, and load (ETL) job to produce reports. Publish the reports to Amazon S3. Use S3 bucket policies to limit access to the reports.",
        "correct": false
      },
      {
        "text": "Create an AWS Glue table and crawler for the data in Amazon S3. Use Amazon Athena Federated Query to access data within Amazon RDS for PostgreSQL. Generate reports by using Amazon Athena. Publish the reports to Amazon S3. Use S3 bucket policies to limit access to the reports.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company runs an ecommerce application on Amazon EC2 instances behind an Application Load Balancer. The instances run in an Amazon EC2 Auto Scaling group across multiple Availability Zones. The Auto Scaling group scales based on CPU utilization metrics. The ecommerce application stores the transaction data in a MySQL 8.0 database that is hosted on a large EC2 instance. The database's performance degrades quickly as application load increases. The application handles more read requests than write transactions. The company wants a solution that will automatically scale the database to meet the demand of unpredictable read workloads while maintaining high availability. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Use Amazon Redshift with a single node for leader and compute functionality.",
        "correct": false
      },
      {
        "text": "Use Amazon RDS with a Single-AZ deployment Configure Amazon RDS to add reader instances in a different Availability Zone.",
        "correct": false
      },
      {
        "text": "Use Amazon Aurora with a Multi-AZ deployment. Configure Aurora Auto Scaling with Aurora Replicas.",
        "correct": true
      },
      {
        "text": "Use Amazon ElastiCache for Memcached with EC2 Spot Instances.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company has an application that ingests incoming messages. Dozens of other applications and microservices then quickly consume these messages. The number of messages varies drastically and sometimes increases suddenly to 100,000 each second. The company wants to decouple the solution and increase scalability. Which solution meets these requirements?",
    "options": [
      {
        "text": "Persist the messages to Amazon Kinesis Data Analytics. Configure the consumer applications to read and process the messages.",
        "correct": false
      },
      {
        "text": "Deploy the ingestion application on Amazon EC2 instances in an Auto Scaling group to scale the number of EC2 instances based on CPU metrics.",
        "correct": false
      },
      {
        "text": "Write the messages to Amazon Kinesis Data Streams with a single shard. Use an AWS Lambda function to preprocess messages and store them in Amazon DynamoDB. Configure the consumer applications to read from DynamoDB to process the messages.",
        "correct": false
      },
      {
        "text": "Publish the messages to an Amazon Simple Notification Service (Amazon SNS) topic with multiple Amazon Simple Queue Service (Amazon SOS) subscriptions. Configure the consumer applications to process the messages from the queues.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "An application development team is designing a microservice that will convert large images to smaller, compressed images. When a user uploads an image through the web interface, the microservice should store the image in an Amazon S3 bucket, process and compress the image with an AWS Lambda function, and store the image in its compressed form in a different S3 bucket. A solutions architect needs to design a solution that uses durable, stateless components to process the images automatically. Which combination of actions will meet these requirements? (Choose two.)",
    "options": [
      {
        "text": "Create an Amazon Simple Queue Service (Amazon SQS) queue. Configure the S3 bucket to send a notification to the SQS queue when an image is uploaded to the S3 bucket.",
        "correct": true
      },
      {
        "text": "Configure the Lambda function to use the Amazon Simple Queue Service (Amazon SQS) queue as the invocation source. When the SQS message is successfully processed, delete the message in the queue.",
        "correct": true
      },
      {
        "text": "Configure the Lambda function to monitor the S3 bucket for new uploads. When an uploaded image is detected, write the file name to a text file in memory and use the text file to keep track of the images that were processed.",
        "correct": false
      },
      {
        "text": "Launch an Amazon EC2 instance to monitor an Amazon Simple Queue Service (Amazon SQS) queue. When items are added to the queue, log the file name in a text file on the EC2 instance and invoke the Lambda function.",
        "correct": false
      },
      {
        "text": "Configure an Amazon EventBridge (Amazon CloudWatch Events) event to monitor the S3 bucket. When an image is uploaded, send an alert to an Amazon ample Notification Service (Amazon SNS) topic with the application owner's email address for further processing.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company has a three-tier web application that is deployed on AWS. The web servers are deployed in a public subnet in a VPC. The application servers and database servers are deployed in private subnets in the same VPC. The company has deployed a third-party virtual firewall appliance from AWS Marketplace in an inspection VPC. The appliance is configured with an IP interface that can accept IP packets. A solutions architect needs to integrate the web application with the appliance to inspect all traffic to the application before the traffic reaches the web server. Which solution will meet these requirements with the LEAST operational overhead?",
    "options": [
      {
        "text": "Create a Network Load Balancer in the public subnet of the application's VPC to route the traffic to the appliance for packet inspection.",
        "correct": false
      },
      {
        "text": "Create an Application Load Balancer in the public subnet of the application's VPC to route the traffic to the appliance for packet inspection.",
        "correct": false
      },
      {
        "text": "Deploy a transit gateway in the inspection VPConfigure route tables to route the incoming packets through the transit gateway.",
        "correct": false
      },
      {
        "text": "Deploy a Gateway Load Balancer in the inspection VPC. Create a Gateway Load Balancer endpoint to receive the incoming packets and forward the packets to the appliance.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company wants to improve its ability to clone large amounts of production data into a test environment in the same AWS Region. The data is stored in Amazon EC2 instances on Amazon Elastic Block Store (Amazon EBS) volumes. Modifications to the cloned data must not affect the production environment. The software that accesses this data requires consistently high I/O performance. A solutions architect needs to minimize the time that is required to clone the production data into the test environment. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Take EBS snapshots of the production EBS volumes. Restore the snapshots onto EC2 instance store volumes in the test environment.",
        "correct": false
      },
      {
        "text": "Configure the production EBS volumes to use the EBS Multi-Attach feature. Take EBS snapshots of the production EBS volumes. Attach the production EBS volumes to the EC2 instances in the test environment.",
        "correct": false
      },
      {
        "text": "Take EBS snapshots of the production EBS volumes. Create and initialize new EBS volumes. Attach the new EBS volumes to EC2 instances in the test environment before restoring the volumes from the production EBS snapshots.",
        "correct": false
      },
      {
        "text": "Take EBS snapshots of the production EBS volumes. Turn on the EBS fast snapshot restore feature on the EBS snapshots. Restore the snapshots into new EBS volumes. Attach the new EBS volumes to EC2 instances in the test environment.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "An ecommerce company wants to launch a one-deal-a-day website on AWS. Each day will feature exactly one product on sale for a period of 24 hours. The company wants to be able to handle millions of requests each hour with millisecond latency during peak hours. Which solution will meet these requirements with the LEAST operational overhead?",
    "options": [
      {
        "text": "Use Amazon S3 to host the full website in different S3 buckets. Add Amazon CloudFront distributions. Set the S3 buckets as origins for the distributions. Store the order data in Amazon S3.",
        "correct": false
      },
      {
        "text": "Deploy the full website on Amazon EC2 instances that run in Auto Scaling groups across multiple Availability Zones. Add an Application Load Balancer (ALB) to distribute the website traffic. Add another ALB for the backend APIs. Store the data in Amazon RDS for MySQL.",
        "correct": false
      },
      {
        "text": "Migrate the full application to run in containers. Host the containers on Amazon Elastic Kubernetes Service (Amazon EKS). Use the Kubernetes Cluster Autoscaler to increase and decrease the number of pods to process bursts in traffic. Store the data in Amazon RDS for MySQL.",
        "correct": false
      },
      {
        "text": "Use an Amazon S3 bucket to host the website's static content. Deploy an Amazon CloudFront distribution. Set the S3 bucket as the origin. Use Amazon API Gateway and AWS Lambda functions for the backend APIs. Store the data in Amazon DynamoDB.",
        "correct": true
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A solutions architect is using Amazon S3 to design the storage architecture of a new digital media application. The media files must be resilient to the loss of an Availability Zone. Some files are accessed frequently while other files are rarely accessed in an unpredictable pattern. The solutions architect must minimize the costs of storing and retrieving the media files. Which storage option meets these requirements?",
    "options": [
      {
        "text": "S3 Standard.",
        "correct": false
      },
      {
        "text": "S3 Intelligent-Tiering.",
        "correct": true
      },
      {
        "text": "S3 Standard-Infrequent Access (S3 Standard-IA).",
        "correct": false
      },
      {
        "text": "S3 One Zone-Infrequent Access (S3 One Zone-IA).",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company is storing backup files by using Amazon S3 Standard storage. The files are accessed frequently for 1 month. However, the files are not accessed after 1 month. The company must keep the files indefinitely. Which storage solution will meet these requirements MOST cost-effectively?",
    "options": [
      {
        "text": "Configure S3 Intelligent-Tiering to automatically migrate objects.",
        "correct": false
      },
      {
        "text": "Create an S3 Lifecycle configuration to transition objects from S3 Standard to S3 Glacier Deep Archive after 1 month.",
        "correct": true
      },
      {
        "text": "Create an S3 Lifecycle configuration to transition objects from S3 Standard to S3 Standard-Infrequent Access (S3 Standard-IA) after 1 month.",
        "correct": false
      },
      {
        "text": "Create an S3 Lifecycle configuration to transition objects from S3 Standard to S3 One Zone-Infrequent Access (S3 One Zone-IA) after 1 month.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A company observes an increase in Amazon EC2 costs in its most recent bill. The billing team notices unwanted vertical scaling of instance types for a couple of EC2 instances. A solutions architect needs to create a graph comparing the last 2 months of EC2 costs and perform an in-depth analysis to identify the root cause of the vertical scaling. How should the solutions architect generate the information with the LEAST operational overhead?",
    "options": [
      {
        "text": "Use AWS Budgets to create a budget report and compare EC2 costs based on instance types.",
        "correct": false
      },
      {
        "text": "Use Cost Explorer's granular filtering feature to perform an in-depth analysis of EC2 costs based on instance types.",
        "correct": true
      },
      {
        "text": "Use graphs from the AWS Billing and Cost Management dashboard to compare EC2 costs based on instance types for the last 2 months.",
        "correct": false
      },
      {
        "text": "Use AWS Cost and Usage Reports to create a report and send it to an Amazon S3 bucket. Use Amazon QuickSight with Amazon S3 as a source to generate an interactive graph based on instance types.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A company is designing an application. The application uses an AWS Lambda function to receive information through Amazon API Gateway and to store the information in an Amazon Aurora PostgreSQL database. During the proof-of-concept stage, the company has to increase the Lambda quotas significantly to handle the high volumes of data that the company needs to load into the database. A solutions architect must recommend a new design to improve scalability and minimize the configuration effort. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Refactor the Lambda function code to Apache Tomcat code that runs on Amazon EC2 instances. Connect the database by using native Java Database Connectivity (JDBC) drivers.",
        "correct": false
      },
      {
        "text": "Change the platform from Aurora to Amazon DynamoDProvision a DynamoDB Accelerator (DAX) cluster. Use the DAX client SDK to point the existing DynamoDB API calls at the DAX cluster.",
        "correct": false
      },
      {
        "text": "Set up two Lambda functions. Configure one function to receive the information. Configure the other function to load the information into the database. Integrate the Lambda functions by using Amazon Simple Notification",
        "correct": false
      },
      {
        "text": "Set up two Lambda functions. Configure one function to receive the information. Configure the other function to load the information into the database. Integrate the Lambda functions by using an Amazon Simple Queue Service (Amazon SQS) queue.",
        "correct": true
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company needs to review its AWS Cloud deployment to ensure that its Amazon S3 buckets do not have unauthorized configuration changes. What should a solutions architect do to accomplish this goal?",
    "options": [
      {
        "text": "Turn on AWS Config with the appropriate rules.",
        "correct": true
      },
      {
        "text": "Turn on AWS Trusted Advisor with the appropriate checks.",
        "correct": false
      },
      {
        "text": "Turn on Amazon Inspector with the appropriate assessment template.",
        "correct": false
      },
      {
        "text": "Turn on Amazon S3 server access logging. Configure Amazon EventBridge (Amazon Cloud Watch Events).",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company is launching a new application and will display application metrics on an Amazon CloudWatch dashboard. The company's product manager needs to access this dashboard periodically. The product manager does not have an AWS account. A solutions architect must provide access to the product manager by following the principle of least privilege. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Share the dashboard from the CloudWatch console. Enter the product manager's email address, and complete the sharing steps. Provide a shareable link for the dashboard to the product manager.",
        "correct": true
      },
      {
        "text": "Create an IAM user specifically for the product manager. Attach the CloudWatchReadOnlyAccess AWS managed policy to the user. Share the new login credentials with the product manager. Share the browser URL of the correct dashboard with the product manager.",
        "correct": false
      },
      {
        "text": "Create an IAM user for the company's employees. Attach the ViewOnlyAccess AWS managed policy to the IAM user. Share the new login credentials with the product manager. Ask the product manager to navigate to the CloudWatch console and locate the dashboard by name in the Dashboards section.",
        "correct": false
      },
      {
        "text": "Deploy a bastion server in a public subnet. When the product manager requires access to the dashboard, start the server and share the RDP credentials. On the bastion server, ensure that the browser is configured to open the dashboard URL with cached AWS credentials that have appropriate permissions to view the dashboard.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company is migrating applications to AWS. The applications are deployed in different accounts. The company manages the accounts centrally by using AWS Organizations. The company's security team needs a single sign-on (SSO) solution across all the company's accounts. The company must continue managing the users and groups in its on-premises self-managed Microsoft Active Directory. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Enable AWS Single Sign-On (AWS SSO) from the AWS SSO console. Create a one-way forest trust or a one-way domain trust to connect the company's self-managed Microsoft Active Directory with AWS SSO by using AWS Directory Service for Microsoft Active Directory.",
        "correct": false
      },
      {
        "text": "Enable AWS Single Sign-On (AWS SSO) from the AWS SSO console. Create a two-way forest trust to connect the company's self-managed Microsoft Active Directory with AWS SSO by using AWS Directory Service for Microsoft Active Directory.",
        "correct": true
      },
      {
        "text": "Use AWS Directory Service. Create a two-way trust relationship with the company's self-managed Microsoft Active Directory.",
        "correct": false
      },
      {
        "text": "Deploy an identity provider (IdP) on premises. Enable AWS Single Sign-On (AWS SSO) from the AWS SSO console.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company provides a Voice over Internet Protocol (VoIP) service that uses UDP connections. The service consists of Amazon EC2 instances that run in an Auto Scaling group. The company has deployments across multiple AWS Regions. The company needs to route users to the Region with the lowest latency. The company also needs automated failover between Regions. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Deploy a Network Load Balancer (NLB) and an associated target group. Associate the target group with the Auto Scaling group. Use the NLB as an AWS Global Accelerator endpoint in each Region.",
        "correct": true
      },
      {
        "text": "Deploy an Application Load Balancer (ALB) and an associated target group. Associate the target group with the Auto Scaling group. Use the ALB as an AWS Global Accelerator endpoint in each Region.",
        "correct": false
      },
      {
        "text": "Deploy a Network Load Balancer (NLB) and an associated target group. Associate the target group with the Auto Scaling group. Create an Amazon Route 53 latency record that points to aliases for each NLB. Create an Amazon CloudFront distribution that uses the latency record as an origin.",
        "correct": false
      },
      {
        "text": "Deploy an Application Load Balancer (ALB) and an associated target group. Associate the target group with the Auto Scaling group. Create an Amazon Route 53 weighted record that points to aliases for each ALB. Deploy an Amazon CloudFront distribution that uses the weighted record as an origin.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A development team runs monthly resource-intensive tests on its general purpose Amazon RDS for MySQL DB instance with Performance Insights enabled. The testing lasts for 48 hours once a month and is the only process that uses the database. The team wants to reduce the cost of running the tests without reducing the compute and memory attributes of the DB instance. Which solution meets these requirements MOST cost-effectively?",
    "options": [
      {
        "text": "Stop the DB instance when tests are completed. Restart the DB instance when required.",
        "correct": false
      },
      {
        "text": "Use an Auto Scaling policy with the DB instance to automatically scale when tests are completed.",
        "correct": false
      },
      {
        "text": "Create a snapshot when tests are completed. Terminate the DB instance and restore the snapshot when required.",
        "correct": true
      },
      {
        "text": "Modify the DB instance to a low-capacity instance when tests are completed. Modify the DB instance again when required.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A company that hosts its web application on AWS wants to ensure all Amazon EC2 instances, Amazon RDS DB instances, and Amazon Redshift clusters are configured with tags. The company wants to minimize the effort of configuring and operating this check. What should a solutions architect do to accomplish this?",
    "options": [
      {
        "text": "Use AWS Config rules to define and detect resources that are not properly tagged.",
        "correct": true
      },
      {
        "text": "Use Cost Explorer to display resources that are not properly tagged. Tag those resources manually.",
        "correct": false
      },
      {
        "text": "Write API calls to check all resources for proper tag allocation. Periodically run the code on an EC2 instance.",
        "correct": false
      },
      {
        "text": "Write API calls to check all resources for proper tag allocation. Schedule an AWS Lambda function through Amazon CloudWatch to periodically run the code.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company runs an online marketplace web application on AWS. The application serves hundreds of thousands of users during peak hours. The company needs a scalable, near-real-time solution to share the details of millions of financial transactions with several other internal applications. Transactions also need to be processed to remove sensitive data before being stored in a document database for low-latency retrieval. What should a solutions architect recommend to meet these requirements?",
    "options": [
      {
        "text": "Store the transactions data into Amazon DynamoDB. Set up a rule in DynamoDB to remove sensitive data from every transaction upon write. Use DynamoDB Streams to share the transactions data with other applications.",
        "correct": false
      },
      {
        "text": "Stream the transactions data into Amazon Kinesis Data Firehose to store data in Amazon DynamoDB and Amazon S3. Use AWS Lambda integration with Kinesis Data Firehose to remove sensitive data. Other applications can consume the data stored in Amazon S3.",
        "correct": false
      },
      {
        "text": "Stream the transactions data into Amazon Kinesis Data Streams. Use AWS Lambda integration to remove sensitive data from every transaction and then store the transactions data in AmazonDynamoDB. Other applications can consume the transactions data off the Kinesis data stream.",
        "correct": true
      },
      {
        "text": "Store the batched transactions data in Amazon S3 as files. Use AWS Lambda to process every file and remove sensitive data before updating the files in Amazon S3. The Lambda function then stores the data in Amazon DynamoDB. Other applications can consume transaction files stored in Amazon S3.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A company is preparing to launch a public-facing web application in the AWS Cloud. The architecture consists of Amazon EC2 instances within a VPC behind an Elastic Load Balancer (ELB). A third-party service is used for the DNS. The company's solutions architect must recommend a solution to detect and protect against large-scale DDoS attacks. Which solution meets these requirements?",
    "options": [
      {
        "text": "Enable Amazon GuardDuty on the account.",
        "correct": false
      },
      {
        "text": "Enable Amazon Inspector on the EC2 instances.",
        "correct": false
      },
      {
        "text": "Enable AWS Shield and assign Amazon Route 53 to it.",
        "correct": false
      },
      {
        "text": "Enable AWS Shield Advanced and assign the ELB to it.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company is building an application in the AWS Cloud. The application will store data in Amazon S3 buckets in two AWS Regions. The company must use an AWS Key Management Service (AWS KMS) customer managed key to encrypt all data that is stored in the S3 buckets. The data in both S3 buckets must be encrypted and decrypted with the same KMS key. The data and the key must be stored in each of the two Regions. Which solution will meet these requirements with the LEAST operational overhead?",
    "options": [
      {
        "text": "Create an S3 bucket in each Region. Configure the S3 buckets to use server-side encryption with Amazon S3 managed encryption keys (SSE-S3). Configure replication between the S3 buckets.",
        "correct": false
      },
      {
        "text": "Create a customer managed multi-Region KMS key. Create an S3 bucket in each Region. Configure replication between the S3 buckets. Configure the application to use the KMS key with client-side encryption.",
        "correct": true
      },
      {
        "text": "Create a customer managed KMS key and an S3 bucket in each Region. Configure the S3 buckets to use server-side encryption with Amazon S3 managed encryption keys (SSE-S3). Configure replication between the S3 buckets.",
        "correct": false
      },
      {
        "text": "Create a customer managed KMS key and an S3 bucket in each Region. Configure the S3 buckets to use server-side encryption with AWS KMS keys (SSE-KMS). Configure replication between the S3 buckets.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company recently launched a variety of new workloads on Amazon EC2 instances in its AWS account. The company needs to create a strategy to access and administer the instances remotely and securely. The company needs to implement a repeatable process that works with native AWS services and follows the AWS Well-Architected Framework. Which solution will meet these requirements with the LEAST operational overhead?",
    "options": [
      {
        "text": "Use the EC2 serial console to directly access the terminal interface of each instance for administration.",
        "correct": false
      },
      {
        "text": "Attach the appropriate IAM role to each existing instance and new instance. Use AWS Systems Manager Session Manager to establish a remote SSH session.",
        "correct": true
      },
      {
        "text": "Create an administrative SSH key pair. Load the public key into each EC2 instance. Deploy a bastion host in a public subnet to provide a tunnel for administration of each instance.",
        "correct": false
      },
      {
        "text": "Establish an AWS Site-to-Site VPN connection. Instruct administrators to use their local on-premises machines to connect directly to the instances by using SSH keys across the VPN tunnel.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A development team needs to host a website that will be accessed by other teams. The website contents consist of HTML, CSS, client-side JavaScript, and images. Which method is the MOST cost-effective for hosting the website?",
    "options": [
      {
        "text": "Containerize the website and host it in AWS Fargate.",
        "correct": false
      },
      {
        "text": "Create an Amazon S3 bucket and host the website there.",
        "correct": true
      },
      {
        "text": "Deploy a web server on an Amazon EC2 instance to host the website.",
        "correct": false
      },
      {
        "text": "Configure an Application Load Balancer with an AWS Lambda target that uses the Express.js framework.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company has a production workload that runs on 1,000 Amazon EC2 Linux instances. The workload is powered by third-party software. The company needs to patch the third-party software on all EC2 instances as quickly as possible to remediate a critical security vulnerability. What should a solutions architect do to meet these requirements?",
    "options": [
      {
        "text": "Create an AWS Lambda function to apply the patch to all EC2 instances.",
        "correct": false
      },
      {
        "text": "Configure AWS Systems Manager Patch Manager to apply the patch to all EC2 instances.",
        "correct": false
      },
      {
        "text": "Schedule an AWS Systems Manager maintenance window to apply the patch to all EC2 instances.",
        "correct": false
      },
      {
        "text": "Use AWS Systems Manager Run Command to run a custom command that applies the patch to all EC2 instances.",
        "correct": true
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company uses Amazon RDS for PostgreSQL databases for its data tier. The company must implement password rotation for the databases. Which solution meets this requirement with the LEAST operational overhead?",
    "options": [
      {
        "text": "Store the password in AWS Secrets Manager. Enable automatic rotation on the secret.",
        "correct": true
      },
      {
        "text": "Store the password in AWS Systems Manager Parameter Store. Enable automatic rotation on the parameter.",
        "correct": false
      },
      {
        "text": "Store the password in AWS Systems Manager Parameter Store. Write an AWS Lambda function that rotates the password.",
        "correct": false
      },
      {
        "text": "Store the password in AWS Key Management Service (AWS KMS). Enable automatic rotation on the customer master key (CMK).",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company runs its application on Oracle Database Enterprise Edition. The company needs to migrate the application and the database to AWS. The company can use the Bring Your Own License (BYOL) model while migrating to AWS. The application uses third-party database features that require privileged access. A solutions architect must design a solution for the database migration. Which solution will meet these requirements MOST cost-effectively?",
    "options": [
      {
        "text": "Migrate the database to Amazon RDS for Oracle by using native tools. Replace the third-party features with AWS Lambda.",
        "correct": false
      },
      {
        "text": "Migrate the database to Amazon RDS Custom for Oracle by using native tools. Customize the new database settings to support the third-party features.",
        "correct": true
      },
      {
        "text": "Migrate the database to Amazon DynamoDB by using AWS Database Migration Service (AWS DMS). Customize the new database settings to support the third-party features.",
        "correct": false
      },
      {
        "text": "Migrate the database to Amazon RDS for PostgreSQL by using AWS Database Migration Service (AWS DMS). Rewrite the application code to remove the dependency on third-party features.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company has deployed a multi-account strategy on AWS by using AWS Control Tower. The company has provided individual AWS accounts to each of its developers. The company wants to implement controls to limit AWS resource costs that the developers incur. Which solution will meet these requirements with the LEAST operational overhead?",
    "options": [
      {
        "text": "Instruct each developer to tag all their resources with a tag that has a key of CostCenter and a value of the developer's name. Use the required-tags AWS Config managed rule to check for the tag. Create an AWS Lambda function to terminate resources that do not have the tag. Configure AWS Cost Explorer to send a daily report to each developer to monitor their spending.",
        "correct": false
      },
      {
        "text": "Use AWS Budgets to establish budgets for each developer account. Set up budget alerts for actual and forecast values to notify developers when they exceed or expect to exceed their assigned budget. Use AWS Budgets actions to apply a DenyAll policy to the developer's IAM role to prevent additional resources from being launched when the assigned budget is reached.",
        "correct": true
      },
      {
        "text": "Use AWS Cost Explorer to monitor and report on costs for each developer account. Configure Cost Explorer to send a daily report to each developer to monitor their spending. Use AWS Cost Anomaly Detection to detect anomalous spending and provide alerts.",
        "correct": false
      },
      {
        "text": "Use AWS Service Catalog to allow developers to launch resources within a limited cost range. Create AWS Lambda functions in each AWS account to stop running resources at the end of each work day. Configure the Lambda functions to resume the resources at the start of each work day.",
        "correct": false
      }
    ],
    "domain": "Design High-Performing Architectures"
  },
  {
    "question": "A solutions architect is designing an application that will allow business users to upload objects to Amazon S3. The solution needs to maximize object durability. Objects also must be readily available at any time and for any length of time. Users will access objects frequently within the first 30 days after the objects are uploaded, but users are much less likely to access objects that are older than 30 days. Which solution meets these requirements MOST cost-effectively?",
    "options": [
      {
        "text": "Store all the objects in S3 Standard with an S3 Lifecycle rule to transition the objects to S3 Glacier after 30 days.",
        "correct": false
      },
      {
        "text": "Store all the objects in S3 Standard with an S3 Lifecycle rule to transition the objects to S3 Standard-Infrequent Access (S3 Standard-IA) after 30 days.",
        "correct": true
      },
      {
        "text": "Store all the objects in S3 Standard with an S3 Lifecycle rule to transition the objects to S3 One Zone-Infrequent Access (S3 One Zone-IA) after 30 days.",
        "correct": false
      },
      {
        "text": "Store all the objects in S3 Intelligent-Tiering with an S3 Lifecycle rule to transition the objects to S3 Standard-Infrequent Access (S3 Standard-IA) after 30 days.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A solutions architect is designing a three-tier web application. The architecture consists of an internet-facing Application Load Balancer (ALB) and a web tier that is hosted on Amazon EC2 instances in private subnets. The application tier with the business logic runs on EC2 instances in private subnets. The database tier consists of Microsoft SQL Server that runs on EC2 instances in private subnets. Security is a high priority for the company. Which combination of security group configurations should the solutions architect use? (Choose three.)",
    "options": [
      {
        "text": "Configure the security group for the web tier to allow inbound HTTPS traffic from the security group for the ALB.",
        "correct": true
      },
      {
        "text": "Configure the security group for the web tier to allow outbound HTTPS traffic to 0.0.0.0/0.",
        "correct": false
      },
      {
        "text": "Configure the security group for the database tier to allow inbound Microsoft SQL Server traffic from the security group for the application tier.",
        "correct": true
      },
      {
        "text": "Configure the security group for the database tier to allow outbound HTTPS traffic and Microsoft SQL Server trac to the security group for the web tier.",
        "correct": false
      },
      {
        "text": "Configure the security group for the application tier to allow inbound HTTPS traffic from the security group for the web tier.",
        "correct": true
      },
      {
        "text": "Configure the security group for the application tier to allow outbound HTTPS traffic and Microsoft SQL Server traffic to the security group for the web tier.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "A company has released a new version of its production application. The company's workload uses Amazon EC2, AWS Lambda, AWS Fargate, and Amazon SageMaker. The company wants to cost optimize the workload now that usage is at a steady state. The company wants to cover the most services with the fewest savings plans. Which combination of savings plans will meet these requirements? (Choose two.)",
    "options": [
      {
        "text": "Purchase an EC2 Instance Savings Plan for Amazon EC2 and SageMaker.",
        "correct": false
      },
      {
        "text": "Purchase a Compute Savings Plan for Amazon EC2, Lambda, and SageMaker.",
        "correct": false
      },
      {
        "text": "Purchase a SageMaker Savings Plan.",
        "correct": true
      },
      {
        "text": "Purchase a Compute Savings Plan for Lambda, Fargate, and Amazon EC2.",
        "correct": true
      },
      {
        "text": "Purchase an EC2 Instance Savings Plan for Amazon EC2 and Fargate.",
        "correct": false
      }
    ],
    "domain": "Design Cost-Optimized Architectures"
  },
  {
    "question": "A company uses a Microsoft SQL Server database. The company's applications are connected to the database. The company wants to migrate to an Amazon Aurora PostgreSQL database with minimal changes to the application code. Which combination of steps will meet these requirements? (Choose two.)",
    "options": [
      {
        "text": "Use the AWS Schema Conversion Tool (AWS SCT) to rewrite the SQL queries in the applications.",
        "correct": false
      },
      {
        "text": "Enable Babelfish on Aurora PostgreSQL to run the SQL queries from the applications.",
        "correct": true
      },
      {
        "text": "Migrate the database schema and data by using the AWS Schema Conversion Tool (AWS SCT) and AWS Database Migration Service (AWS DMS).",
        "correct": true
      },
      {
        "text": "Use Amazon RDS Proxy to connect the applications to Aurora PostgreSQL.",
        "correct": false
      },
      {
        "text": "Use AWS Database Migration Service (AWS DMS) to rewrite the SQL queries in the applications.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  },
  {
    "question": "A company plans to rehost an application to Amazon EC2 instances that use Amazon Elastic Block Store (Amazon EBS) as the attached storage. A solutions architect must design a solution to ensure that all newly created Amazon EBS volumes are encrypted by default. The solution must also prevent the creation of unencrypted EBS volumes. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Configure the EC2 account attributes to always encrypt new EBS volumes.",
        "correct": false
      },
      {
        "text": "Use AWS Config. Configure the encrypted-volumes identifier. Apply the default AWS Key Management Service (AWS KMS) key.",
        "correct": true
      },
      {
        "text": "Configure AWS Systems Manager to create encrypted copies of the EBS volumes. Reconfigure the EC2 instances to use the encrypted volumes.",
        "correct": false
      },
      {
        "text": "Create a customer managed key in AWS Key Management Service (AWS KMS). Configure AWS Migration Hub to use the key when the company migrates workloads.",
        "correct": false
      }
    ],
    "domain": "Design Secure Architectures"
  },
  {
    "question": "An ecommerce company wants to collect user clickstream data from the company's website for real-time analysis. The website experiences fluctuating traffic patterns throughout the day. The company needs a scalable solution that can adapt to varying levels of traffic. Which solution will meet these requirements?",
    "options": [
      {
        "text": "Use a data stream in Amazon Kinesis Data Streams in on-demand mode to capture the clickstream data. Use AWS Lambda to process the data in real time.",
        "correct": true
      },
      {
        "text": "Use Amazon Kinesis Data Firehose to capture the clickstream data. Use AWS Glue to process the data in real time.",
        "correct": false
      },
      {
        "text": "Use Amazon Kinesis Video Streams to capture the clickstream data. Use AWS Glue to process the data in real time.",
        "correct": false
      },
      {
        "text": "Use Amazon Managed Service for Apache Flink (previously known as Amazon Kinesis Data Analytics) to capture the clickstream data. Use AWS Lambda to process the data in real time.",
        "correct": false
      }
    ],
    "domain": "Design Resilient Architectures"
  }
];