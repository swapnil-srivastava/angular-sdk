import { Component, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FieldBase } from '@pega/angular-sdk-components';
import { FieldWarningDirective } from '@pega/angular-sdk-components';
import { ComponentMapperComponent } from '@pega/angular-sdk-components';
import { handleEvent } from '@pega/angular-sdk-components';
import { PConnFieldProps } from '@pega/angular-sdk-components';

interface DixlMediaCoOcktoRedirectProps extends PConnFieldProps {
  // If any, enter additional props that only exist on Text here
  fieldMetadata?: any;
}

@Component({
  selector: 'app-dixl-media-co-ockto-redirect',
  templateUrl: './dixl-media-co-ockto-redirect.component.html',
  styleUrls: ['./dixl-media-co-ockto-redirect.component.scss'],
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, FieldWarningDirective, forwardRef(() => ComponentMapperComponent)]
})
export class DixlMediaCoOcktoRedirectComponent extends FieldBase {
  configProps$: DixlMediaCoOcktoRedirectProps;

  /**
   * Updates the component when there are changes in the state.
   */
  override updateSelf(): void {
    // Resolve configuration properties
    this.configProps$ = this.pConn$.resolveConfigProps(this.pConn$.getConfigProps()) as DixlMediaCoOcktoRedirectProps;

    // Update component common properties
    this.updateComponentCommonProperties(this.configProps$);

    // Get and set component specific properties
    const { value } = this.configProps$;
    this.value$ = value;
  }

  fieldOnChange(event: any) {
    const oldVal = this.value$ ?? '';
    const isValueChanged = event.target.value.toString() !== oldVal.toString();

    if (isValueChanged) {
      this.pConn$.clearErrorMessages({
        property: this.propName
      });
    }
  }

  fieldOnBlur(event: any) {
    const oldVal = this.value$ ?? '';
    const isValueChanged = event.target.value.toString() !== oldVal.toString();

    if (isValueChanged) {
      const value = event?.target?.value;
      handleEvent(this.actionsApi, 'changeNblur', this.propName, value);
    }
  }
}
