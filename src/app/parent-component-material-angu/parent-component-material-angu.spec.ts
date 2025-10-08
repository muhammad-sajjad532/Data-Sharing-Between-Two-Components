import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentComponentMaterialAngu } from './parent-component-material-angu';

describe('ParentComponentMaterialAngu', () => {
  let component: ParentComponentMaterialAngu;
  let fixture: ComponentFixture<ParentComponentMaterialAngu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParentComponentMaterialAngu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParentComponentMaterialAngu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
