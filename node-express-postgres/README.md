## Prerequisites

Make sure you have the following tools installed on your system:

![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)

## Getting Started

1. Clone this repository to your local machine.

    ```bash
    git clone https://github.com/rifaaB/skills-dev-backend
    cd skills-dev-backend
    ```

2. Copy the `.env.example` file and update the necessary environment variables.

    ```bash
        cp .env.example .env
    ```

3. Now install the dependencies using npm.

    ```bash
    npm install
    ```

4. Start the Docker containers for the project.

    ```bash
        docker compose up -d
    ```

    This will start the application, including its dependencies, in detached mode.

5. Inside the docker container of the application, run the following command to create the database and run the migrations.

    ```bash
    npm run migrate:run
    ```
