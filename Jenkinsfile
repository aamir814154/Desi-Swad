pipeline {
    agent any


    environment {
        DOCKER_IMAGE  = "88653/desiswad"
        DOCKER_VERSION= "v1"
    }

    stages {

        stage("Clone Code"){
            steps{
                git "https://github.com/aamir814154/Desi-Swad.git"
            }
        }

        stage("Build Docker Image"){
            steps{
                sh "docker build -t $DOCKER_IMAGE:$DOCKER_VERSION . " 
            }

        }

        stage('Push Docker Image') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'USER',
                    passwordVariable: 'PASS'
                )]) {
                    sh 'echo $PASS | docker login -u $USER --password-stdin'
                    sh 'docker push $DOCKER_IMAGE:$DOCKER_TAG'
                }
            }
        }


        stage("Deploy To Kubernetes"){
            steps{
                sh "kubectl apply -y k8s/deployment/yml"
                sh "kubectl apply -y k8s/service.yml"
            }
        }

        post{
            success{
                echo "deployment is successful"
            }

            failure{
                echo "deployment is failed"
            }
            
        }

    }
}

