import { APIGatewayProxyEvent, Context } from "aws-lambda";

export const main = async (event: APIGatewayProxyEvent, context: Context) => {
  console.log("teste2");
  return {
    statusCode: 200,
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify({
      message: "skrr",
    }),
  };
};
