import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LogoUploadComponent } from './logo-upload.component';
import { ProductOption } from '../../models/product.model';

describe('LogoUploadComponent', () => {
  let component: LogoUploadComponent;
  let fixture: ComponentFixture<LogoUploadComponent>;

  const mockOption: ProductOption = {
    id: 'logo-upload',
    label: 'Logo',
    type: 'file-upload',
    required: false,
    optionDetails: {
      values: [],
      accept: 'image/png',
      maxFileSize: '2MB',
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LogoUploadComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(LogoUploadComponent);
    component = fixture.componentInstance;
    component.option = mockOption;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit fileSelected when a file is chosen', () => {
    spyOn(component.fileSelected, 'emit');
    const file = new File([''], 'test.png', { type: 'image/png' });
    const event = {
      target: {
        files: [file],
      },
    } as unknown as Event;
    component.onFileChange(event);
    expect(component.fileSelected.emit).toHaveBeenCalledWith(file);
  });
});