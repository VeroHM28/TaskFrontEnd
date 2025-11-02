import { FormGroup } from "@angular/forms";

export class FormUtils {

    static isValidField(form: FormGroup, fieldName: string): boolean | null {
        const control = form.get(fieldName);
        return control ? !!(control.errors && control.touched) : null;
    }


    static getFieldError(form: FormGroup, fieldName: string): string | null {
        if (!form.get(fieldName)) return null;

        const errors = form.get(fieldName)?.errors ?? {};
        for (const key of Object.keys(errors)) {
            switch (key) {
                case 'required':
                    return 'Este campo es requerido';
                case 'minlength':
                    return `Mínimo de ${errors['minlength'].requiredLength} caracteres.`;
                case 'email':
                    return 'Correo Electrónico no válido'
            }
        }

        return null;

    }

}