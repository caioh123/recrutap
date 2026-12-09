import React, { useEffect, useState } from 'react';
import { Typography } from '../../components/shared/typography';
import { Phone, Mail, Linkedin, FileText, Edit, Trash } from 'lucide-react';
import {
  CandidateDetailsContainer,
  HeaderSection,
  CandidateInfoContainer,
  ContactInfo,
  ContactItem,
  LocationInfo,
  ContentSection,
  DetailsColumn,
  SkillsColumn,
  DetailRow,
  DetailLabel,
  DetailValue,
  SkillsSection,
  SkillTag,
  AttachmentsSection,
  AttachmentItem,
  RestrictedBadge,
  ActionButtons
} from './styles';
import { useParams } from 'react-router-dom';
import api from '../../services/api';
import { Candidate } from '../../types/candidate';

const NOT_INFORMED = 'Não informado';

const EDUCATION_LABELS: Record<string, string> = {
  incomplete_basic: 'Ensino fundamental incompleto',
  complete_basic: 'Ensino fundamental completo',
  incomplete_higher: 'Ensino superior incompleto',
  complete_higher: 'Ensino superior completo',
  postgraduate: 'Pós-graduação',
};

const ALLOCATION_LABELS: Record<string, string> = {
  remote: 'Remoto',
  'in-person': 'Presencial',
  hybrid: 'Híbrido',
  both: 'Remoto ou presencial',
};

const GENDER_LABELS: Record<string, string> = {
  male: 'Masculino',
  female: 'Feminino',
  others: 'Outro',
};

const SENIORITY_LABELS: Record<string, string> = {
  Junior: 'Júnior',
  Mid: 'Pleno',
  Senior: 'Sênior',
};

const formatText = (value?: string | null) => value?.trim() || NOT_INFORMED;

const formatLabel = (labels: Record<string, string>, value?: string | null) =>
  value ? labels[value] ?? value : NOT_INFORMED;

const formatBoolean = (value?: boolean | null) =>
  value === true ? 'Sim' : value === false ? 'Não' : NOT_INFORMED;

const formatCurrency = (value?: string | number | null) => {
  const amount = Number(value);
  if (!value || !amount) return NOT_INFORMED;
  return amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

const formatLocation = (candidate: Candidate) => {
  const parts = [candidate.neighbourhood, candidate.city, candidate.state, candidate.country].filter(Boolean);
  return parts.length ? parts.join(', ') : NOT_INFORMED;
};

export const CandidateDetails = () => {
  const { id } = useParams();
const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  


  useEffect(() => {
    const fetchCandidate = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await api.get<Candidate>(`/candidates/${id}`);
        setCandidate(response.data);
      } catch (err) {
        setError("Erro ao buscar candidato.");
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchCandidate();
  }, [id]);

  if (loading) return <div>Carregando...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  if (!candidate) return <div>Candidato não encontrado.</div>;

  return (
    <CandidateDetailsContainer>
      <HeaderSection>
        <CandidateInfoContainer>
          <Typography variant="h1">{candidate.name}</Typography>
          <ContactInfo>
            <ContactItem>
              <Phone size={16} />
              <span>{candidate.telephone || '-'}</span>
            </ContactItem>
            <ContactItem>
              <Mail size={16} />
              <span>{candidate.email || '-'}</span>
            </ContactItem>
            <ContactItem>
              <Linkedin size={16} />
              {candidate.socials ? (
                <a href={candidate.socials.startsWith('http') ? candidate.socials : `https://${candidate.socials}`} target="_blank" rel="noopener noreferrer">
                  {candidate.socials}
                </a>
              ) : (
                <span>{NOT_INFORMED}</span>
              )}
            </ContactItem>
          </ContactInfo>
          <LocationInfo>
            <Typography>{formatLocation(candidate)}</Typography>
          </LocationInfo>
        </CandidateInfoContainer>
        <ActionButtons>
          <Edit size={20} />
          <Trash size={20} />
        </ActionButtons>
        {candidate.restricted !== undefined && candidate.restricted !== null && (
          candidate.restricted ? <RestrictedBadge>Restricted</RestrictedBadge> : null
        )}
      </HeaderSection>
      <ContentSection>
        <DetailsColumn>
          <DetailRow>
            <DetailLabel>Faixa Etária</DetailLabel>
            <DetailValue>{candidate.age ? `${candidate.age} anos` : NOT_INFORMED}</DetailValue>
          </DetailRow>
          <DetailRow>
            <DetailLabel>Pretensão Salarial</DetailLabel>
            <DetailValue>{formatCurrency(candidate.wageExpectation)}</DetailValue>
          </DetailRow>
          <DetailRow>
            <DetailLabel>Salário Atual</DetailLabel>
            <DetailValue>	{formatCurrency(candidate.wageActual)}</DetailValue>
          </DetailRow>
          <DetailRow>
            <DetailLabel>Empresa Anterior</DetailLabel>
            <DetailValue>{formatText(candidate.lastCompany)}</DetailValue>
          </DetailRow>
          <DetailRow>
            <DetailLabel>Senioridade</DetailLabel>
            <DetailValue>	{formatLabel(SENIORITY_LABELS, candidate.seniority)}</DetailValue>
          </DetailRow>
          <DetailRow>
            <DetailLabel>Sexo</DetailLabel>
            <DetailValue>{formatLabel(GENDER_LABELS, candidate.gender)}</DetailValue>
          </DetailRow>
          <DetailRow>
            <DetailLabel>PCD</DetailLabel>
            <DetailValue>{formatBoolean(candidate.pcd)}</DetailValue>
          </DetailRow>

          <DetailRow>
            <DetailLabel>Alocação</DetailLabel>
            <DetailValue>{formatLabel(ALLOCATION_LABELS, candidate.alocation)}</DetailValue>
          </DetailRow>
          <DetailRow>
            <DetailLabel>Viagem</DetailLabel>
            <DetailValue>	{formatBoolean(candidate.travel)}</DetailValue>
          </DetailRow>
          <DetailRow>
            <DetailLabel>Disponibilidade de Mudança</DetailLabel>
            <DetailValue>{formatBoolean(candidate.availabilityOfChange)}</DetailValue>
          </DetailRow>
          <DetailRow>
            <DetailLabel>Escolaridade</DetailLabel>
            <DetailValue>{formatLabel(EDUCATION_LABELS, candidate.education)}</DetailValue>
          </DetailRow>
<DetailRow>
  <DetailLabel>Idiomas</DetailLabel>
  <DetailValue>{candidate.languages?.length ? candidate.languages.join(', ') : NOT_INFORMED}</DetailValue>
</DetailRow>
        </DetailsColumn>
        <SkillsColumn>
          <SkillsSection>
            <Typography variant="h3">Skills</Typography>
            <div>
              {candidate.skills && candidate.skills.map((skill: any, index: number) => (
                <SkillTag key={index}>{skill}</SkillTag>
              ))}
            </div>
          </SkillsSection>
          <AttachmentsSection>
            <Typography variant="h3">Anexos</Typography>
            {/* {candidate.attachments && candidate.attachments.map((attachment: any, index: number) => (
              <AttachmentItem key={index}>
                <FileText size={20} color="#B72F2F" />
                <span>{attachment.name}</span>
              </AttachmentItem>
            ))} */}
          </AttachmentsSection>
        </SkillsColumn>
      </ContentSection>
    </CandidateDetailsContainer>
  );
};

export default CandidateDetails;
