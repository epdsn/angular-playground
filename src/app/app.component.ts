import { Component, ElementRef } from '@angular/core';

import { fromEvent } from 'rxjs';
import { scan } from 'rxjs/operators';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  results: any[] = [];
  // cannot change value
  readonly fooOne = { one: '1' } as const;
  readonly fooRO = 54 as const;
  constMessage = 'Const Value has not changed';
  roMessage = `readonly const has not changed ${this.fooRO}`;

  constructor(private _elementRef: ElementRef) {
    //customElements.define('n-c-e', NativeCustomElement);
  }

  ngOnInit() {
    //<MouseEvent> tells RxJS that the source emits MouseEvent.
    fromEvent<MouseEvent>(document, 'click')
      .pipe(scan((count: number, _event: MouseEvent) => count + 1, 0))
      // Similar to reduce, scan declares the accumulator "count" as a number, and source "_event" as a MouseEvent.
      // "_event" must be included so TypeScript knows the second arg is an Event.
      .subscribe((count) => console.log(`Clicked ${count} times`));
  }

  // onStart() {
  //   let customElement = document.createElement('n-c-e');
  //   document.body.appendChild(customElement);
  // }

  // onClear() {
  //   this.results.length = 0;
  // }

  changeConst() {
    // Working with const
    const fnConstValue = { one: 10 };
    let constMessage = `initial value is {{ fnConstValue }}`;
    console.log(this.fooOne.one);

    fnConstValue.one = 20;
  }
}
