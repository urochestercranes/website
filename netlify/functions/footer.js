const { ObjectId } = require('mongodb');

const { getClientPromise } = require('./mongo');

const sendJson = (statusCode, body) => ({
    statusCode,
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify(body)
});

exports.handler = async (event) => {
    const method = event.httpMethod;
    const client = await getClientPromise();
    const collection = () => client.db("Website").collection("footer")

    try {

        if(method === "GET") {
            const item = await collection().findOne({});
            if (item == null) {
                return sendJson(404, item);
            }
            return sendJson(200, item);
        }
        
        if(method === "POST"){
            const body = event.body ? JSON.parse(event.body) : {};
            const result = await collection().insertOne(body)
            return sendJson(201, result);
        }

        if(method === "DELETE"){
            const id = event.queryStringParameters?.id;
            if(!id) return sendJson(400, {error: "Missing ID query parametery"});
            await collection().deleteOne({_id : new ObjectId(id)});
            return sendJson(200, {success : true});
        }

        if (method === "PATCH") {
            const body = event.body ? JSON.parse(event.body) : {};
            const { footer } = body;

            if (!footer || typeof footer !== "object" || Array.isArray(footer)) {
                return sendJson(400, { error: "footer object required" });
            }
            const { _id, id, ...updates } = footer;

            const result = await collection().updateOne({}, { $set: updates });
            return sendJson(200, result);
        }

        return sendJson(405, {error: `Method ${method} not allowed.`})
    }

    catch (error){
        console.error(error);
        return sendJson(500, {error: `Failed to ${method} pages`});
    }
}
