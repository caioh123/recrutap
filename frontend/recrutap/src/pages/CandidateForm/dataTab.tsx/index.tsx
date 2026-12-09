import React from 'react';
import { Formik, Form, Field, ErrorMessage, FormikHelpers } from 'formik';
import { FormContainer, FormRow, FormActions, ButtonContainer } from './styles';
import { Input } from '../../../components/shared/input';
import { Button } from '../../../components/shared/button';
import { Select } from '../../../components/shared/select';
import { CirclePlus, Linkedin, Paperclip } from 'lucide-react';
import { Typography } from '../../../components/shared/typography';
import { useNavigate } from "react-router-dom";

interface DataTabProps {
  initialValues: any;
  validationSchema: any;
  onSubmit: (values: any, helpers: FormikHelpers<any>) => Promise<void>;
  mode: "create" | "edit"
}

export const DataTab: React.FC<DataTabProps> = ({ initialValues, validationSchema, onSubmit, mode }) => {
  const navigate = useNavigate()
  return (
    <FormContainer>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
        enableReinitialize
      >
        {({ errors, touched, isSubmitting, status }) => (
          <Form>
            <FormRow>
              <Field
                as={Input}
                label="Name"
                name="name"
                error={touched.name && errors.name}
                touched={touched.name}
              />

            </FormRow>
            <FormRow>
              <Field
                as={Input}
                label="Email *"
                name="email"
                type="email"
                error={touched.email && errors.email}
                touched={touched.email}
              />
              <Field
                as={Input}
                label="Phone"
                name="telephone"
                isPhone={true}
                error={touched.telephone && errors.telephone}
                touched={touched.telephone}
              />
            </FormRow>
            <FormRow>
              <Field
                as={Input}
                label="Age"
                name="age"
                type="number"
                error={touched.age && errors.age}
                touched={touched.age}
              />
              <Field
                as={Input}
                label="Salary Expected"
                name="wageExpectation"
                error={touched.wageExpectation && errors.wageExpectation}
                touched={touched.wageExpectation}
              />
              <Field
                as={Input}
                label="Actual Salary"
                name="wageActual"
                error={touched.wageActual && errors.wageActual}
                touched={touched.wageActual}
              />
            </FormRow>
            <FormRow>
              <Field
                as={Input}
                label="Last Company"
                name="lastCompany"
                error={touched.lastCompany && errors.lastCompany}
                touched={touched.lastCompany}
              />
              <Field
                as={Select}
                label="PCD"
                name="pcd"
                options={[
                  { value: 'true', label: 'Yes' },
                  { value: 'false', label: 'No' },
                ]}
                error={touched.pcd && errors.pcd}
                touched={touched.pcd}
              />
              <Field
                as={Input}
                label="Seniority"
                name="seniority"
                error={touched.seniority && errors.seniority}
                touched={touched.seniority}
              />
              <Field
                as={Select}
                label="Sex"
                name="gender"
                options={[
                  { value: 'male', label: 'Male' },
                  { value: 'female', label: 'Female' },
                  { value: 'others', label: 'Others' },
                ]}
                error={touched.gender && errors.gender}
                touched={touched.gender}
              />
            </FormRow>
            <FormRow>
              <Field
                as={Input}
                label="Neighbourhood"
                name="neighbourhood"
                error={touched.neighbourhood && errors.neighbourhood}
                touched={touched.neighbourhood}
              />
            </FormRow>
            <FormRow>
              <Field
                as={Input}
                label="Begin Date"
                name="begin"
                type="date"
                error={touched.begin && errors.begin}
                touched={touched.begin}
              />
              <Field
                as={Select}
                label="Allocation"
                name="alocation"
                options={[
                  { value: 'remote', label: 'Remote' },
                  { value: 'in-person', label: 'In-Person' },
                  { value: 'hybrid', label: 'Hybrid' },
                  { value: 'both', label: 'Both' },
                ]}
                error={touched.alocation && errors.alocation}
                touched={touched.alocation}
              />
              <Field
                as={Select}
                label="Travel"
                name="travel"
                options={[
                  { value: 'true', label: 'Yes' },
                  { value: 'false', label: 'No' },
                ]}
                error={touched.travel && errors.travel}
                touched={touched.travel}
              />
              <Field
                as={Select}
                label="Relocation"
                name="availabilityOfChange"
                options={[
                  { value: 'true', label: 'Yes' },
                  { value: 'false', label: 'No' },
                ]}
                error={touched.availabilityOfChange && errors.availabilityOfChange}
                touched={touched.availabilityOfChange}
              />
            </FormRow>
            <FormRow>
              <Field
                as={Select}
                label="Education"
                name="education"
                options={[
                  { value: 'complete_higher', label: 'Complete Higher Education' },
                  { value: 'incomplete_higher', label: 'Incomplete Higher Education' },
                  { value: 'postgraduate', label: 'Postgraduate' },
                  { value: 'complete_basic', label: 'Complete Basic Education' },
                  { value: 'incomplete_basic', label: 'Incomplete Basic Education' },
                ]}
                error={touched.education && errors.education}
                touched={touched.education}
              />
              <Field
                as={Input}
                label="Skills"
                name="skills"
                error={touched.skills && errors.skills}
                touched={touched.skills}

              />
              <Field
                as={Input}
                label="Languages"
                name="languages"
                error={touched.languages && errors.languages}
                touched={touched.languages}
              />
            </FormRow>

            <FormRow>
              <Field
                as={Input}
                label="Social Media"
                name="socials"
                touched={touched.socials}
                error={touched.socials && errors.socials}
              />
              <Linkedin />
            </FormRow>
            <FormRow>
              <ButtonContainer type="button" variant="primary" onClick={() => console.log('Add another social media')}>
                <CirclePlus /> Add another social media
              </ButtonContainer>
            </FormRow>
            <FormRow>
              <Field
                as={Input}
                label="Web Link"
                name="weblink"
                error={touched.weblink && errors.weblink}
                touched={touched.weblink}
              />
            </FormRow>
            <FormRow>
              <ButtonContainer type="button" variant="primary" onClick={() => console.log('Add another web link')}>
                <CirclePlus /> Add another web link
              </ButtonContainer>
            </FormRow>
            <FormRow>
              <label>Status *</label>
              <Field type="radio" name="status" value="available" />
              <label>Available</label>
              <Field type="radio" name="status" value="hired" />
              <label>Hired</label>
              <Field type="radio" name="status" value="under_review" />
              <label>Under Review</label>
              <Typography variant="p" color="red">
                {touched.status && errors.status && <ErrorMessage name="status" component="div" />}
              </Typography>
            </FormRow>
            <FormRow>
              <ButtonContainer type="button" variant="primary" onClick={() => console.log('Attach resume')}>
                <Paperclip />
                Attach Resume
              </ButtonContainer>
            </FormRow>
            {status && (
              <Typography variant='p' color='red'>{status}</Typography>
            )}
            <FormActions>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting
      ? 'Saving...'
      : mode === 'create' ? 'Create New Candidate' : 'Edit Candidate Data'}
              </Button>
              <Button type="button" variant="secondary" onClick={() => navigate('/candidates')}>
                Cancel
              </Button>
            </FormActions>
          </Form>
        )}
      </Formik>
    </FormContainer>
  );
};

