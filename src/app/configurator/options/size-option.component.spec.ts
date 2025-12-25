import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SizeOptionComponent } from './size-option.component';
import { ProductOption } from '../../models/product.model';

describe('SizeOptionComponent', () => {
  let component: SizeOptionComponent;
  let fixture: ComponentFixture<SizeOptionComponent>;

  const mockOption: ProductOption = {
    id: 'size',
    label: 'Größe',
    type: 'dropdown',
    required: true,
    optionDetails: {
      values: [
        { id: 'size|1', value: 'S' },
        { id: 'size|2', value: 'M' },
      ],
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SizeOptionComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(SizeOptionComponent);
    component = fixture.componentInstance;
    component.option = mockOption;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit selectedChange when a size is selected', () => {
    spyOn(component.selectedChange, 'emit');
    component.onSelect('size|2');
    expect(component.selectedChange.emit).toHaveBeenCalledWith('size|2');
  });
});