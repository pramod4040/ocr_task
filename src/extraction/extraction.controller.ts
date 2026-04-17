import { Controller, Get, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path'
import { ExtractionService } from './extraction.service';

@Controller("api/v1/extraction")
export class ExtractionController {

    constructor(
        private readonly extractionService: ExtractionService
    ) {}

  @Post('extract')
  @UseInterceptors(FileInterceptor('image', {
    storage: diskStorage({
      destination: "./uploads",
      filename: (req, file, callback) => {
        const uniqName = Date.now();
        callback(null, uniqName + extname(file.originalname))
      }
    })
  }))
  uploadImage(@UploadedFile() file: any) {

    try {
          // Extract Image from body
        console.log(file);

        let filePath = file.destination + "/" + file.filename;

        return this.extractionService.handleExtraction(filePath);
    } catch (error: any) {
        return { status: "error", message: "Unable to Upload Image and Extract!", details: error.message }
    }
  }
}
