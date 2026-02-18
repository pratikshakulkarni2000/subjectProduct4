import { Component, inject, OnInit } from '@angular/core';
import { SpinnerService } from './shared/service/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'subjectProduct4';
  isLoading : boolean = false

  private _spinnerSer = inject(SpinnerService)

  ngOnInit() : void {
    this._spinnerSer.spinnerObs$.subscribe(res => {
      this.isLoading = res
    })
  }
}
