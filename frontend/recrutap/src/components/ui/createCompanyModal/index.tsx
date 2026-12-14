import { validationSchema } from './schema'
import { ModalContent, ModalOverlay, FormContainer, FormRow, ModalHeader } from './styles'
import { Formik, Form, Field, FormikHelpers } from 'formik'
import { Input } from '../../shared/input';
import { Button } from '../../shared/button';
import api from '../../../services/api';
import { Company } from '../../../types/company';
import { useState } from 'react';
import { getApiErrorMessage } from '../../../services/errors';
import { Typography } from '../../shared/typography';

type CompanyFormValues = Omit<Company, 'id'>

const initialValues: CompanyFormValues = {
    name: "",
    jobOwner: "",
    phone: "",
    email: "",
    department: ""
}

interface CreateCompanyModalProps {
    isCreateCompanyModalOpen: boolean
    setIsCreateCompanyModalOpen: (open: boolean) => void
    title: string
    onCreated: (company: Company) => void | Promise<void>
}



export const CreateCompanyModal: React.FC<CreateCompanyModalProps> = ({ 
    isCreateCompanyModalOpen, 
    setIsCreateCompanyModalOpen, 
    title,
    onCreated
}) => {

    const handleCreateSubmit = async (
        values: CompanyFormValues,
        {setStatus}: FormikHelpers<CompanyFormValues>
    ) => {
        setStatus(undefined)
        try {
            const response = await api.post<Company>("/companies", values)
            await onCreated(response.data)
            setIsCreateCompanyModalOpen(false);
        } catch (error) {
            console.error('Error creating company:', error);
            setStatus(getApiErrorMessage(error));
        } 
      };

      if (!isCreateCompanyModalOpen) return null
    return (

            <ModalOverlay>
                <ModalContent>
                    <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={handleCreateSubmit}
                    >
                        {({ errors, touched, isSubmitting, status }) => (
                            <Form>
                                <ModalHeader>
                                    <h2>{title}</h2>
                                    <button type="button" onClick={() => setIsCreateCompanyModalOpen(false)}>&times;</button>
                                </ModalHeader>
                                <FormContainer>
                                    <FormRow>

                                        <Field
                                            name="name"
                                            label="Company Name"
                                            as={Input}
                                            error={touched.name && errors.name}
                                            touched={touched.name}
                                        />
                                        <Field
                                            name="jobOwner"
                                            label="jobOwner"
                                            as={Input}
                                            error={touched.jobOwner && errors.jobOwner}
                                            touched={touched.jobOwner}
                                        />

                                        <Field
                                            name="email"
                                            label="Email"
                                            as={Input}
                                            error={touched.email && errors.email}
                                            touched={touched.email}
                                        />
                                        <Field
                                            name="department"
                                            label="Department"
                                            as={Input}
                                            error={touched.department && errors.department}
                                            touched={touched.department}
                                        />
                                    </FormRow>

                                    <FormRow>
                                        <Field
                                            name="phone"
                                            label="Phone"
                                            as={Input}
                                            error={touched.phone && errors.phone}
                                            isPhone={true}
                                            touched={touched.phone}
                                        />
                                    </FormRow>

                                    {status && (
                                         <Typography variant="p" color="red">{status}</Typography>
                                    )}
                                    <FormRow>
                                    <Button type="submit" disabled={isSubmitting}>
                                        {isSubmitting ? 'Saving...' : 'Create Company'}
                                    </Button>
                                </FormRow>

                                </FormContainer>
                            </Form>
                        )}
                    </Formik>
                </ModalContent>
            </ModalOverlay>
    )

}