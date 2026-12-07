import { FormContainer, FormRow, CompanyContainer } from "./styles";
import { Typography } from "../../components/shared/typography";
import { Formik, Form, Field, useFormikContext } from 'formik';
import { Input } from "../../components/shared/input";
import { Select } from "../../components/shared/select";
import { validationSchema, initialValues } from "./constants";
import { Button } from "../../components/shared/button";
import { useEffect, useState } from "react";
import { CompanyModal } from "../../components/ui/companyModal";
import { CreateCompanyModal } from "../../components/ui/createCompanyModal";
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import api from "../../services/api";
import { Company } from "../../types/company";

interface JobFormProps {
  jobId?: string
}

type JobFormValues = typeof initialValues;

type SelectedCompany = {
  id?: string;
  name?: string;
  department?: string;
  jobOwner?: string;
  email?: string;
  phone?: string;
};

const splitCommaSeparated = (value: string) =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

const isTrueValue = (value: unknown) => value === true || value === 'true';

const toStringValue = (value: unknown) => {
  if (value === null || value === undefined) {
    return '';
  }

  return String(value);
};

const mapJobToFormValues = (job: any): JobFormValues => ({
  ...initialValues,
  title: job?.title ?? '',
  description: job?.description ?? '',
  skills: Array.isArray(job?.skills) ? job.skills.join(', ') : toStringValue(job?.skills),
  education: job?.education ?? 'bachelors_complete',
  languages: Array.isArray(job?.languages) ? job.languages.join(', ') : toStringValue(job?.languages),
  pcd: Boolean(job?.pcd),
  country: job?.country ?? '',
  state: job?.state ?? '',
  city: job?.city ?? '',
  neighbourhood: job?.neighbourhood ?? '',
  alocation: job?.alocation ?? '',
  travel: Boolean(job?.travel),
  duration: job?.duration ?? '',
  quantity: job?.quantity ?? 0,
  jobOwner: job?.jobOwner ?? '',
  priority: job?.priority ?? '',
  status: job?.status ?? '',
  internalNotes: job?.internalNotes ?? '',
  salary: job?.salary ?? 0,
  companyId: job?.companyId ?? '',
  department: job?.company?.department ?? '',
  createdBy: job?.createdBy ?? '',
});


interface CompanyFieldsProps {
  initialCompany: SelectedCompany;
}

const CompanyFields = ({ initialCompany }: CompanyFieldsProps) => {
  const { setFieldValue } = useFormikContext<JobFormValues>();
  const [selectedCompany, setSelectedCompany] = useState<SelectedCompany>(initialCompany);
  const [isCompanyModalOpen, setIsCompanyModalOpen] = useState<boolean>(false);
  const [isCreateCompanyModalOpen, setIsCreateCompanyModalOpen] = useState<boolean>(false);
  const [companies, setCompanies] = useState<Company[]>([]);

  useEffect(() => {
    setSelectedCompany(initialCompany);
  }, [initialCompany]);

  const handleCompanySelect = (fields: any) => {
    setSelectedCompany(fields);
    setIsCompanyModalOpen(false);

    setFieldValue('companyId', fields.id ?? '');
    setFieldValue('department', fields.department ?? '');
    setFieldValue('jobOwner', fields.jobOwner ?? '');
  };

  const getCompanies = async () => {
    try {
      const response = await api.get("/companies")
      setCompanies(response.data)
    } catch (error) {
      console.error('Error fetching companies:', error)
    }
  }

  useEffect(() => {
    getCompanies()
  }, [isCreateCompanyModalOpen])

  return (
    <>
      <CompanyContainer>
        <FormRow>
          <Typography variant="h2">Company Data</Typography>
        </FormRow>
        <FormRow>
          <Field
            name="company"
            label="Company"
            as={Input}
            readOnly
            onClick={() => setIsCompanyModalOpen(true)}
            value={selectedCompany.name}
          />
          <Field
            name="department"
            label="Department"
            as={Input}
            readOnly
            value={selectedCompany.department}
          />
        </FormRow>
        <FormRow>
          <Field
            name="jobOwner"
            label="Job Owner"
            as={Input}
            readOnly
            value={selectedCompany.jobOwner}
          />
        </FormRow>
      </CompanyContainer>
      <CompanyModal
        isOpen={isCompanyModalOpen}
        onClose={() => setIsCompanyModalOpen(false)}
        title="Select Company"
        companies={companies}
        handleCompanySelect={handleCompanySelect}
        setIsCreateCompanyModalOpen={setIsCreateCompanyModalOpen}
        isCreateCompanyModalOpen={isCreateCompanyModalOpen}
        onCompanyCreated={() => { }}
      />
      <CreateCompanyModal
        isCreateCompanyModalOpen={isCreateCompanyModalOpen}
        setIsCreateCompanyModalOpen={setIsCreateCompanyModalOpen}
        title="Create Company"
      />
    </>
  );
};

export const JobForm: React.FC<JobFormProps> = ({ jobId }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const params = useParams()
  const resolvedJobId = params.id || jobId
  const jobEditId = resolvedJobId && resolvedJobId !== ':id' ? resolvedJobId : undefined
  const [formValues, setFormValues] = useState<JobFormValues>(initialValues);
  const [selectedCompany, setSelectedCompany] = useState<SelectedCompany>({});
  const [loadingJob, setLoadingJob] = useState(false);
  const isCreateMode = location.pathname === "/job-form";
  const mode = isCreateMode ? "create" : "edit";

  useEffect(() => {
    const loadJob = async () => {
      if (isCreateMode || !jobEditId) {
        setFormValues(initialValues);
        setSelectedCompany({});
        return;
      }

      setLoadingJob(true);
      try {
        const response = await api.get(`/jobs/${jobEditId}`);
        setFormValues(mapJobToFormValues(response.data));
        setSelectedCompany(response.data.company || {});
      } catch (error) {
        console.error('Error loading job for edit:', error);
        setFormValues(initialValues);
        setSelectedCompany({});
      } finally {
        setLoadingJob(false);
      }
    };

    loadJob();
  }, [isCreateMode, jobEditId]);

  const handleSubmit = async (values: JobFormValues) => {
    try {
      const me = await api.get('/users/me');

      const payload = {
        title: values.title,
        description: values.description,
        companyId: values.companyId,
        skills: splitCommaSeparated(values.skills),
        education: values.education || undefined,
        languages: splitCommaSeparated(values.languages),
        pcd: isTrueValue(values.pcd),
        country: values.country || undefined,
        state: values.state || undefined,
        city: values.city || undefined,
        neighbourhood: values.neighbourhood || undefined,
        alocation: values.alocation || undefined,
        travel: isTrueValue(values.travel),
        duration: values.duration || undefined,
        quantity: Number(values.quantity),
        jobOwner: values.jobOwner || undefined,
        priority: values.priority || undefined,
        status: values.status || undefined,
        internalNotes: values.internalNotes || undefined,
        salary: values.salary ? Number(values.salary) : undefined,
        createdBy: me.data.id,
      }

      if (mode === 'create' || !jobEditId) {
        await api.post('/jobs', payload)
      } else {
        await api.put(`/jobs/${jobEditId}`, payload)
      }

      navigate('/jobs')
    } catch (error) {
      console.error('Error submitting job form:', error);
    }
  };

  return (
    <FormContainer>
      <Typography variant="h1">
        {mode === "create" ? "Add Job" : "Edit Job"}
      </Typography>
      <Formik
        initialValues={formValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ errors, touched }) => (
          <Form>
            <FormRow>
              <Field
                name="title"
                label="Title"
                as={Input}
                error={touched.title && errors.title}
                touched={touched.title}
              />
              <Field
                as={Input}
                label="Skills"
                name="skills"
                error={touched.skills && errors.skills}
                touched={touched.skills}
              />
            </FormRow>
            <FormRow>
              <Field
                name="education"
                label="Education"
                as={Select}
                error={touched.education && errors.education}
                touched={touched.education}
                options={[
                  { value: 'elementary', label: 'Elementary School' },
                  { value: 'high_school', label: 'High School' },
                  { value: 'bachelors_incomplete', label: 'Bachelor\'s Degree (Incomplete)' },
                  { value: 'bachelors_complete', label: 'Bachelor\'s Degree (Complete)' },
                  { value: 'masters_incomplete', label: 'Master\'s Degree (Incomplete)' },
                  { value: 'masters_complete', label: 'Master\'s Degree (Complete)' },
                  { value: 'phd_incomplete', label: 'PhD (Incomplete)' },
                  { value: 'phd_complete', label: 'PhD (Complete)' }
                ]}
              />
            </FormRow>
            <FormRow>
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
            </FormRow>

            <FormRow>
              <Field
                name="country"
                label="Country"
                as={Input}
                error={touched.country && errors.country}
                touched={touched.country}
              />
              <Field
                name="state"
                label="State"
                as={Input}
                error={touched.state && errors.state}
                touched={touched.state}
              />
              <Field
                name="city"
                label="City"
                as={Input}
                error={touched.city && errors.city}
                touched={touched.city}
              />
              <Field
                name="neighbourhood"
                label="Neighbourhood"
                as={Input}
                error={touched.neighbourhood && errors.neighbourhood}
                touched={touched.neighbourhood}
              />
            </FormRow>

            <FormRow>
              <Field
                name="alocation"
                label="Allocation"
                as={Select}
                error={touched.alocation && errors.alocation}
                touched={touched.alocation}
                options={[
                  { value: 'remote', label: 'Remote' },
                  { value: 'hybrid', label: 'Hybrid' },
                  { value: 'onsite', label: 'On-site' },
                ]}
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
            </FormRow>
            <CompanyFields initialCompany={selectedCompany} />
            <FormRow>
              <Field
                name="duration"
                label="Duration (months)"
                as={Input}
                type="text"
                error={touched.duration && errors.duration}
                touched={touched.duration}
              />
              <Field
                name="quantity"
                label="Open Positions"
                as={Input}
                type="number"
                error={touched.quantity && errors.quantity}
                touched={touched.quantity}
              />
            </FormRow>

            <FormRow>
              <Field
                name="priority"
                label="Priority"
                as={Select}
                error={touched.priority && errors.priority}
                touched={touched.priority}
                options={[
                  { value: 'low', label: 'Low' },
                  { value: 'medium', label: 'Medium' },
                  { value: 'high', label: 'High' },
                ]}
              />
            </FormRow>

            <FormRow>
              <Field
                name="status"
                label="Status"
                as={Select}
                error={touched.status && errors.status}
                touched={touched.status}
                options={[
                  { value: 'draft', label: 'Draft' },
                  { value: 'published', label: 'Published' },
                  { value: 'closed', label: 'Closed' },
                ]}
              />
            </FormRow>

            <FormRow>
              <label>
                Description
                <Field
                  as="textarea"
                  name="description"
                  rows={4}
                  style={{ width: '100%', padding: '8px' }}
                />
              </label>
            </FormRow>

            <FormRow>
              <Field
                name="salary"
                label="Salary ($)"
                as={Input}
                type="number"
                error={touched.salary && errors.salary}
                touched={touched.salary}
              />
            </FormRow>

            <FormRow>
              <Button type="submit">
                {mode === "create" ? "Create Job" : "Edit Job Data "}
              </Button>
              <Button type="button" variant="secondary" onClick={() => navigate('/jobs')}>Cancel</Button>
            </FormRow>

          </Form>
        )}
      </Formik>
    </FormContainer>
  );
};


