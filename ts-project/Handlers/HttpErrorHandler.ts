export class HttpError extends Error
{
    status: number;

    constructor(status :number, message :string)
    {
        super(`Request failed with status ${status} -  ${message}`)
        this.status = status;
        this.name = "HttpError";
    }
}
export class BadRequestError extends HttpError
{
    constructor(message : string){
        super(400, message);
        this.name = "BadRequest";
    } 
}
export class BadInputError extends HttpError
{
    constructor(message : string){
        super(400, message);
        this.name = "Bad Input";
    } 
}
export class UnexpectedError extends HttpError
{
    constructor(message : string){
        super(500, message);
        this.name = "Unexpected Error";
    } 
}
export class NodeNoExist extends HttpError
{
    constructor(message : string){
        super(500, message);
        this.name = "Unexpected Error";
    } 
}