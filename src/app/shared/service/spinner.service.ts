import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Ipro } from '../models/pro';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {

  constructor() { }

  private _spinnerSub$ : BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)
  spinnerObs$ : Observable<boolean> = this._spinnerSub$.asObservable()
  setSpinner(s : boolean){
    this._spinnerSub$.next(s)
  }
}
