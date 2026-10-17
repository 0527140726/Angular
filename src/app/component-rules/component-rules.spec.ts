import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentRules } from './component-rules';

describe('ComponentRules', () => {
  let component: ComponentRules;
  let fixture: ComponentFixture<ComponentRules>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentRules],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponentRules);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
