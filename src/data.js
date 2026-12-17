import { Phone } from "lucide-react"

export const profile = {
  github: 'https://github.com/RahulPbagad',
  photo: '',
  resume: '',
  email: 'rahulbagad2000@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rahul-bagad-878434224/',
  Phone : '+91 8010836468',
}

const repo = (name) => profile.github + '/' + name

export const projects = [
  {
    type: 'Hands-on capstone · AWS Mumbai',
    title: 'RahulInfotech AWS EKS & GitOps Platform',
    description: 'A development environment with Terraform-provisioned AWS infrastructure, a Flask API on EKS, PostgreSQL on RDS, and a frontend served by S3 and CloudFront.',
    tech: ['AWS', 'Terraform', 'GitHub Actions', 'EKS', 'Helm', 'Argo CD'],
    flows: [
      ['Infrastructure', ['GitHub', 'GitHub Actions', 'AWS OIDC', 'Terraform', 'AWS']],
      ['Delivery', ['Backend source', 'Docker build', 'Amazon ECR', 'Helm configuration', 'Argo CD sync', 'Amazon EKS']],
      ['Frontend', ['Visitor', 'Route 53', 'CloudFront', 'Amazon S3']],
      ['API and data', ['Frontend', 'Application Load Balancer', 'Flask on EKS', 'RDS PostgreSQL']],
      ['Observability', ['Cluster metrics', 'Prometheus', 'Grafana']],
    ],
    notes: [
      'The development API returned HTTP 200 on its health endpoint during project verification.',
      'Resolved an image pull failure by correcting the image reference and syncing the deployment in Argo CD.',
      'Resolved an AWS Load Balancer Controller installation conflict by correcting ownership of the pre-created ServiceAccount and verifying its IAM role configuration.',
    ],
    links: [['Infrastructure', repo('production-eks-devops-platform')], ['Backend', repo('backend-rahulinfotech')], ['Frontend', repo('frontend-rahulinfotech')], ['Helm charts', repo('rahulinfotech-helm-charts')]],
  },
  {
    type: 'Hands-on lab · CI/CD & DevSecOps',
    title: 'BoardGame Jenkins CI/CD Pipeline',
    description: 'A seven-server AWS EC2 lab design covering Jenkins, Kubernetes, quality and security checks, artifact publishing, and monitoring.',
    tech: ['Jenkins', 'Maven', 'SonarQube', 'Trivy', 'Nexus', 'Docker', 'Kubernetes'],
    flows: [
      ['Delivery', ['Git checkout', 'Maven compile', 'Maven tests', 'Trivy filesystem scan', 'SonarQube analysis', 'Quality gate', 'Nexus publish', 'Docker build and tag', 'Trivy image scan', 'Docker Hub push', 'Kubernetes deploy', 'Rollout verification']],
      ['Lab topology', ['Jenkins', 'Kubernetes control plane', 'Worker 1', 'Worker 2', 'SonarQube', 'Nexus', 'Prometheus and Grafana']],
    ],
    notes: [
      'Terraform provisions the EC2 lab. The Kubernetes design uses CRI-O and Flannel.',
      'Troubleshot SonarQube startup by inspecting container state, logs, and host resources.',
      'The diagram shows the intended pipeline. An end-to-end build result is pending verification.',
    ],
    links: [],
  },
]

export const incidents = [
  ['CrashLoopBackOff', 'Check the last termination reason, previous logs, probes, configuration, and memory limits.', 'kubectl logs POD -n NAMESPACE --previous'],
  ['ImagePullBackOff', 'Check the image URI and tag, registry authentication, and pull events.', 'kubectl describe pod POD -n NAMESPACE'],
  ['ALB 502 Bad Gateway', 'Compare target health with service endpoints, ports, and application logs.', 'kubectl get endpointslices -n NAMESPACE'],
  ['HPA not scaling', 'Compare HPA conditions and current metrics. Check resource requests and replica limits.', 'kubectl describe hpa HPA -n NAMESPACE'],
  ['Node NotReady', 'Review node conditions, resource pressure, kubelet logs, and networking.', 'kubectl describe node NODE'],
  ['RDS connectivity', 'Check private DNS, network reachability, security groups, TLS settings, and authentication from an authorized client.', 'pg_isready -h DB_HOST -p 5432'],
  ['Jenkins pipeline failure', 'Identify the failing stage and check its logs, agent, dependencies, and credentials configuration.', 'jenkins-cli console JOB_NAME BUILD_NUMBER'],
  ['Linux disk full', 'Check filesystem and inode usage. Identify large directories and deleted files still held open.', 'df -h && df -i'],
  ['Docker container exits', 'Check the exit status, logs, entrypoint, and host resource availability.', 'docker logs --tail 100 CONTAINER'],
  ['Terraform state issue', 'Confirm backend and workspace, inspect state, and coordinate with any active run before recovering.', 'terraform workspace show && terraform state list'],
  ['PVC attachment issue', 'Inspect PVC events, StorageClass, volume topology, and CSI driver health.', 'kubectl describe pvc PVC -n NAMESPACE'],
]
