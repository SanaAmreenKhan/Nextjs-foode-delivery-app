const username = process.env.MONGO_USERNAME;
const password = process.env.MONGO_PASSWORD;

export const connectionString = `mongodb+srv://${username}:${password}@cluster0.vm0hzjn.mongodb.net/restoDB?appName=Cluster0`
