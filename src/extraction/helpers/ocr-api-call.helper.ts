import { Injectable } from "@nestjs/common";
import axios from "axios";
import FormData from "form-data";
import * as fs from "fs";

@Injectable()
export class OcrApiCall {
  async ocrApiCall(filePath: string): Promise<any> {
    const url = process.env.OCR_API_CALL;

    const data = new FormData();
    data.append("files", fs.createReadStream(filePath));

    const config = {
      method: "post" as const,
      maxBodyLength: Infinity,
      url,
      headers: {
        ...data.getHeaders(),
      },
      data,
    };

    const response = await axios.request(config);
    console.log(response.data)
    return response.data;
  }
}

