import * as Yup from "yup"

export const validationSchema = Yup.object({
    email: Yup.string().email('Email inválido').required('Obrigatório'),
    password: Yup.string().min(1, 'Mínimo 1 caracteres').required('Obrigatório'),
})