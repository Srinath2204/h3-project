import { H3, serve } from "h3";
import Role from "./src/models/role.js";
import db from "./src/models/index.js"
import dbConfig from "./src/config/db.config.js";
import bookRoute from "./src/routes/book.routes.js";


const app = new H3();

const connectDB = async () => {
    try {
        await db.mongoose.
            connect(`mongodb://${dbConfig.HOST}:${dbConfig.PORT}/${dbConfig.DB}`, {
                useNewUrlParser: true,
                useUnifiedTopology: true
            });
        console.log("Successfully connected to Database");
    } catch (error) {
        console.error("Error occurred while connecting to Database", error);
        process.exit();
    }
};

const setInitialRolesInDB = async () => {
    try {
        const count = await Role.estimatedDocumentCount();
        if(count === 0){
            await new Role({ name: "Admin" }).save();
            console.log("'Admin' role created successfully");

            await new Role({ name: "User" }).save();
            console.log("'User' role created successfully");
        }
    } catch (error) {
        console.error("Error in setting initial roles:", error);
    }
}
connectDB();
setInitialRolesInDB();

app.use(bookRoute.handler);


serve(app, {port: 5000})
