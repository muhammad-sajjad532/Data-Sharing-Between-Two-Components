import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildComponentMaterialAngu } from './child-component-material-angu';

describe('ChildComponentMaterialAngu', () => {
  let component: ChildComponentMaterialAngu;
  let fixture: ComponentFixture<ChildComponentMaterialAngu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildComponentMaterialAngu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChildComponentMaterialAngu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
