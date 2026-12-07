import * as Yup from "yup";

export const validationSchema = Yup.object({
  title: Yup.string()
    .required("Title is required")
    .min(3, "Title must be at least 3 characters"),
  
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters"),

  skills: Yup.string()
    .required("Skills are required")
    .min(1, "Add at least one skill"),

  education: Yup.string()
    .required("Education is required")
    .oneOf([
      'elementary',
      'high_school',
      'bachelors_incomplete',
      'bachelors_complete',
      'masters_incomplete',
      'masters_complete',
      'phd_incomplete',
      'phd_complete'
    ], "Invalid education level"),

  languages: Yup.string()
    .required("Languages are required")
    .min(1, "Add at least one language"),

  pcd: Yup.boolean()
    .required("PCD field is required"),

  country: Yup.string(),
  state: Yup.string(),
  city: Yup.string(),
  neighbourhood: Yup.string(),
  
  alocation: Yup.string()
    .oneOf(['remote', 'hybrid', 'onsite', 'in-person', 'both', 'office'], "Invalid allocation type"),

  travel: Yup.boolean()
    .required("Travel field is required"),

  duration: Yup.string()
    .nullable(),

  quantity: Yup.number()
    .required("Quantity is required")
    .min(1, "Quantity must be at least 1")
    .integer("Quantity must be an integer"),

  jobOwner: Yup.string(),

  priority: Yup.string()
    .oneOf(['low', 'medium', 'high'], "Invalid priority"),

  status: Yup.string()
    .oneOf(['draft', 'published', 'closed'], "Invalid status"),

  internalNotes: Yup.string(),

  salary: Yup.number()
    .min(0, "Salary cannot be negative")
    .nullable(),

  companyId: Yup.string()
    .required("Company ID is required")
    .uuid("Invalid company ID"),

  department: Yup.string()
    .required("Department field is required"),

});

export const initialValues = {
  title: "",
  description: "",
  skills: "",
  education: "bachelors_complete",
  pcd: false,
  country: "",
  state: "",
  city: "",
  neighbourhood: "",
  alocation: "",
  travel: false,
  duration: "",
  quantity: 0,
  jobOwner: "",
  priority: "",
  status: "",
  internalNotes: "",
  salary: 0,
  companyId: "",
  department: "",
  languages: "",
  createdBy: "",
}
