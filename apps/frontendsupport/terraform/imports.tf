import {
  to = aws_cloudfront_distribution.frontendsupport
  id = "E3H4YDK8TII931"
}

import {
  to = aws_acm_certificate.frontendsupport
  id = "arn:aws:acm:us-east-1:313095418189:certificate/e988019e-3e50-4307-a27f-6bfc53e1f23f"
}

import {
  to = aws_s3_bucket.site
  id = "frontendsupport-site-313095418189"
}

import {
  to = aws_s3_bucket_website_configuration.site
  id = "frontendsupport-site-313095418189"
}

import {
  to = aws_s3_bucket_public_access_block.site
  id = "frontendsupport-site-313095418189"
}

import {
  to = aws_s3_bucket_policy.site
  id = "frontendsupport-site-313095418189"
}

import {
  to = aws_route53_record.apex
  id = "Z0216720CFOU1WEGLPEW_frontendrescue.com_A"
}

import {
  to = aws_route53_record.cert_validation["frontendrescue.com"]
  id = "Z0216720CFOU1WEGLPEW__5fb0df7a16838743d8b34c5501c68f4e.frontendrescue.com_CNAME"
}
