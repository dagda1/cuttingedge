variable "aws_region" {
  description = "AWS region for deployment"
  type        = string
  default     = "us-east-1"
}

variable "app_name" {
  description = "Name of the application, used in resource names and tags"
  type        = string
  default     = "frontendsupport"
}

variable "custom_domain" {
  description = "Custom domain for the CloudFront distribution"
  type        = string
  default     = "frontendrescue.com"
}

variable "route53_zone_name" {
  description = "Route 53 hosted zone name"
  type        = string
  default     = "frontendrescue.com"
}
