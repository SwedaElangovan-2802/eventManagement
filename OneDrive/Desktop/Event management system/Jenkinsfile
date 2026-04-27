pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Deploy') {
            steps {
                script {
                    if (env.BRANCH_NAME == "dev") {
                        echo "Deploying TEST..."
                        sh 'docker-compose up --build -d frontend-test backend mongo'
                    } else if (env.BRANCH_NAME == "main") {
                        echo "Deploying PROD..."
                        sh 'docker-compose up --build -d frontend-prod backend mongo'
                    }
                }
            }
        }
    }
}