import { Component } from '@angular/core';
import { UploadDownload } from '../../aulas/upload-download/upload-download';
import { UploadDownload as UploadDownloadExercicio } from '../../exercicios/upload-download/upload-download';
import { Alerta } from '../../shared/alerta/alerta';

@Component({
  selector: 'app-upload-download-pagina',
  imports: [UploadDownload, UploadDownloadExercicio, Alerta],
  templateUrl: './upload-download-pagina.html',
  styleUrl: './upload-download-pagina.css',
})
export class UploadDownloadPagina {}
