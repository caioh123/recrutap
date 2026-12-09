import React, { useEffect, useState } from 'react';
import { FormContainer, FormTitle } from './styles';
import { Tabs } from '../../components/shared/tabs';
import { initialValues, validationSchema } from './dataTab.tsx/constants';
import { DataTab } from './dataTab.tsx/index';
import { JobTab } from './jobTab.tsx/index';
import { InterviewTab } from './InterviewTab';
import { NotesTab } from './NotesTab';
import { BlacklistTab } from './BlacklistTab';
import { Typography } from '../../components/shared/typography';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';
import { FormikHelpers } from 'formik';
import { getApiErrorMessage } from '../../services/errors';

interface CandidateFormProps {
  candidateId?: string
}

type CandidateFormValues = typeof initialValues;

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

const mapCandidateToFormValues = (candidate: any): CandidateFormValues => ({
  ...initialValues,
  name: candidate?.name ?? '',
  email: candidate?.email ?? '',
  telephone: candidate?.telephone ?? '',
  age: candidate?.age ?? 0,
  wageExpectation: candidate?.wageExpectation ?? 0,
  wageActual: candidate?.wageActual ?? 0,
  lastCompany: candidate?.lastCompany ?? '',
  seniority: candidate?.seniority ?? '',
  gender: candidate?.gender ?? '',
  pcd: Boolean(candidate?.pcd),
  country: candidate?.country ?? '',
  state: candidate?.state ?? '',
  city: candidate?.city ?? '',
  neighbourhood: candidate?.neighbourhood ?? '',
  begin: candidate?.begin ? String(candidate.begin).slice(0, 10) : '',
  alocation: candidate?.alocation ?? '',
  travel: Boolean(candidate?.travel),
  availabilityOfChange: Boolean(candidate?.availabilityOfChange),
  education: candidate?.education ?? '',
  skills: Array.isArray(candidate?.skills) ? candidate.skills.join(', ') : toStringValue(candidate?.skills),
  languages: Array.isArray(candidate?.languages) ? candidate.languages.join(', ') : toStringValue(candidate?.languages),
  socials: candidate?.socials ?? '',
  weblink: candidate?.weblink ?? '',
  cv: candidate?.cv ?? '',
  status: candidate?.status ?? 'available',
});

export const CandidateForm: React.FC<CandidateFormProps> = ({ candidateId }) => {
  let tabs
  const location = useLocation()
  const navigate = useNavigate()
  const params = useParams()
  const resolvedCandidateId = params.id || candidateId
  const candidateEditId = resolvedCandidateId && resolvedCandidateId !== ':id' ? resolvedCandidateId : undefined
  const [formValues, setFormValues] = useState<CandidateFormValues>(initialValues)
  const [loadingCandidate, setLoadingCandidate] = useState(false)

  const isCreateMode = location.pathname === "/candidate-form";
  const mode = isCreateMode ? "create" : "edit";

  useEffect(() => {
    const loadCandidate = async () => {
      if (isCreateMode || !candidateEditId) {
        setFormValues(initialValues);
        return;
      }

      setLoadingCandidate(true);
      try {
        const response = await api.get(`/candidates/${candidateEditId}`);
        setFormValues(mapCandidateToFormValues(response.data));
      } catch (error) {
        console.error('Error loading candidate for edit:', error);
        setFormValues(initialValues);
      } finally {
        setLoadingCandidate(false);
      }
    };

    loadCandidate();
  }, [candidateEditId, isCreateMode]);


  const handleSubmit = async (values: CandidateFormValues, { setStatus }: FormikHelpers<CandidateFormValues>) => {
    setStatus(undefined)

    try {
      const me = await api.get('/users/me');

      const payload = {
      name: values.name,
      email: values.email,
      telephone: values.telephone || undefined,
      age: values.age === 0 ? undefined : Number(values.age),
      wageExpectation: values.wageExpectation === 0 ? undefined : Number(values.wageExpectation),
      wageActual: values.wageActual === 0 ? undefined : Number(values.wageActual),
      lastCompany: values.lastCompany || undefined,
      seniority: values.seniority || undefined,
      gender: values.gender || undefined,
      pcd: isTrueValue(values.pcd),
      country: values.country || undefined,
      state: values.state || undefined,
      city: values.city || undefined,
      neighbourhood: values.neighbourhood || undefined,
      begin: values.begin || undefined,
      alocation: values.alocation || undefined,
      travel: isTrueValue(values.travel),
      availabilityOfChange: isTrueValue(values.availabilityOfChange),
      education: values.education || undefined,
      skills: splitCommaSeparated(values.skills),
      languages: splitCommaSeparated(values.languages),
      socials: values.socials || undefined,
      weblink: values.weblink || undefined,
      cv: values.cv || undefined,
      status: values.status || 'available',
      createdBy: me.data.id,
    };

        if (mode === 'create' || !candidateEditId) {
      await api.post('/candidates', payload);
    } else {
      await api.put(`/candidates/${candidateEditId}`, payload);
    }

    navigate('/candidates');

    } catch (error) {
      console.error('Error submitting candidate form:', error);
    setStatus(getApiErrorMessage(error));
    }

    



  };

  if (!isCreateMode) {
    tabs = [
      {
        id: "data",
        label: "Data",
        content: (
          <DataTab
            initialValues={formValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            mode={mode}
          />
        )
      },
      {
        id: 'jobs',
        label: 'Jobs',
        content: (
          <JobTab />
        )
      },
      {
        id: 'interview',
        label: 'Interview',
        content: <InterviewTab />,
      },
      {
        id: 'observation',
        label: 'Observation',
        content: <NotesTab />
      },
      {
        id: 'blacklist',
        label: 'Blacklist',
        content: <BlacklistTab />
      }
    ]
  }
  else {
    tabs = [
      {
        id: "data",
        label: "Data",
        content: (
          <DataTab
            initialValues={formValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            mode={mode}
          />
        )
      }
    ]
  }


  return (
    <FormContainer>
      <Typography variant='h1'>
        {mode === "create" ? "Add Candidate" : "Edit Candidate"}
      </Typography>
      {loadingCandidate ? <Typography>Loading candidate...</Typography> : null}
      <Tabs tabs={tabs} />
    </FormContainer>
  );
};

export default CandidateForm;
