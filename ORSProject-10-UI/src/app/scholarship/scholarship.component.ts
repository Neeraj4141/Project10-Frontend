import { Component } from '@angular/core';
import { BaseCtl } from '../base.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

//scholarship
@Component({
  selector: 'app-scholarship',
  templateUrl: './scholarship.component.html',
})
export class ScholarshipComponent extends BaseCtl {

  constructor(locator: ServiceLocatorService, route: ActivatedRoute) {
    super(locator.endpoints.SCHOLARSHIP, locator, route)
  }

}
