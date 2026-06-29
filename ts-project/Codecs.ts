import { Codec, string } from "purify-ts";
import { Right, Left } from "purify-ts";

//ASK ELI IF I CAN CONNECT INTERFACES TO THE CODECS DIRECTLY INSTEAD OF WRITING THE MANUALY

export const NodeNameCodec = Codec.interface({
    name : string
})
export const OldNewCodec = Codec.interface({
    OldName : string,
    NewName : string
})
export const SrcTrgtCodec = Codec.interface({
    SourceName : string,
    TargetName : string
})