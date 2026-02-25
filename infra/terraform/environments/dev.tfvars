environment = "dev"
aws_region  = "us-east-1"

# EKS
eks_cluster_version     = "1.29"
eks_node_instance_types = ["t3.medium"]
eks_node_desired_size   = 2
eks_node_min_size       = 1
eks_node_max_size       = 3

# RDS
rds_instance_class    = "db.t3.micro"
rds_allocated_storage = 20
db_name               = "safewatch"

# ElastiCache
redis_node_type  = "cache.t3.micro"
redis_num_nodes  = 1
