import re
import json
import os

def assign_domain(question_text):
    text_lower = question_text.lower()
    
    # Keywords for each domain
    domains = {
        "Design Secure Architectures": [
            "iam", "security", "encrypt", "kms", "waf", "shield", "cognito", "guardduty", 
            "inspector", "macie", "organization", "policy", "permission", "auth", "access",
            "protect", "attack", "ddos", "compliance", "audit", "directory", "identity",
            "private", "public", "vpn", "firewall", "acl", "credential", "key", "certificate"
        ],
        "Design Resilient Architectures": [
            "availability", "failover", "disaster", "recovery", "backup", "replication",
            "auto scaling", "multi-az", "fault tolerance", "sqs", "decouple", "sns",
            "resili", "durable", "reliability", "rto", "rpo", "standby", "redundant",
            "queue", "buffer", "dlq", "elastic load balance", "elb", "alb", "nlb"
        ],
        "Design High-Performing Architectures": [
            "performance", "latency", "throughput", "cache", "elasticache", "cloudfront",
            "accelerator", "placement group", "hpc", "compute", "limit", "burst",
            "efficiency", "faster", "speed", "read replica", "iops", "bandwidth",
            "optimization", "scale", "global", "edge"
        ],
        "Design Cost-Optimized Architectures": [
            "cost", "price", "bill", "spot", "saving", "budget", "s3", "tiering",
            "glacier", "cheap", "expense", "spend", "monitor", "finance", "pay",
            "reserved", "on-demand", "allocation", "utilization", "idle"
        ]
    }
    
    scores = {domain: 0 for domain in domains}
    
    for domain, keywords in domains.items():
        for keyword in keywords:
            if keyword in text_lower:
                scores[domain] += 1
                
    # If no keywords matched, default to "General" or pick one randomly or mostly likely
    # Let's default to "Design High-Performing Architectures" as a catch-all if secure/cost/resilient don't match,
    # or just return "Uncategorized" and we handle it.
    # User specifically asked for the 4 domains. Let's return the one with max score.
    
    max_score = 0
    best_domain = "Design Resilient Architectures" # Default if tie or 0, good middle ground
    
    for domain, score in scores.items():
        if score > max_score:
            max_score = score
            best_domain = domain
            
    return best_domain

def parse_markdown_quiz(file_path):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    chunks = re.split(r'^###\s+', content, flags=re.MULTILINE)
    
    questions = []
    
    for chunk in chunks[1:]:
        lines = chunk.strip().split('\n')
        if not lines:
            continue
            
        question_text = lines[0].strip()
        
        options = []
        for line in lines[1:]:
            line = line.strip()
            match = re.match(r'^-\s+\[(x| )\]\s+(.*)', line)
            if match:
                is_correct = match.group(1) == 'x'
                option_text = match.group(2).strip()
                options.append({
                    'text': option_text,
                    'correct': is_correct
                })
        
        if options:
            domain = assign_domain(question_text)
            questions.append({
                'question': question_text,
                'options': options,
                'domain': domain
            })
            
    return questions

def save_to_js(questions, output_path):
    js_content = f"const quizData = {json.dumps(questions, indent=2)};"
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(js_content)
    print(f"Successfully saved {len(questions)} questions to {output_path}")

if __name__ == "__main__":
    readme_path = r"C:\Users\Omar\Downloads\AWS-Certified-Solutions-Architect-Associate-SAA-C03-Practice-Tests-Exams-Questions-Answers-main\AWS-Certified-Solutions-Architect-Associate-SAA-C03-Practice-Tests-Exams-Questions-Answers-main\README.md"
    output_path = r"C:\Users\Omar\Downloads\AWS-Certified-Solutions-Architect-Associate-SAA-C03-Practice-Tests-Exams-Questions-Answers-main\AWS-Certified-Solutions-Architect-Associate-SAA-C03-Practice-Tests-Exams-Questions-Answers-main\questions.js"
    
    if os.path.exists(readme_path):
        data = parse_markdown_quiz(readme_path)
        save_to_js(data, output_path)
    else:
        print(f"File not found: {readme_path}")
