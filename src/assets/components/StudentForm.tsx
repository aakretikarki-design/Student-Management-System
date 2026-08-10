import {useEffect, useState, useRef} from "react";
import type {Student} from "../type/Student";
import {useForm} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { studentSchema } from "../validation/studentSchema";
import type{z} from "zod";
import { toast } from "react-toastify";
import Button from "./common/Button.tsx";
import FormField from "./common/FormField.tsx";

type StudentFormData = z.infer<typeof studentSchema>;

interface StudentFormProps{
    onAddStudent: (student:Student) => void;
    onUpdateStudent:(student:Student)=>void;
    editingStudent: Student | null;
    onClose?: () => void;
}
function StudentForm({onAddStudent, onUpdateStudent, editingStudent, onClose}:StudentFormProps){
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState("");
    const {
        register,
        handleSubmit,
        formState:{errors},
        reset,
        setValue
    }=useForm<StudentFormData>({
        resolver: zodResolver(studentSchema)
    })

    useEffect(() => {
        if (editingStudent) {
            reset(editingStudent);
            setPreview(editingStudent.avatar);
        } else {
            reset();
            setPreview("");
        }
    }, [editingStudent, reset]);
    
    function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = () => {
            const image = reader.result as string;

            setPreview(image);
            setValue("avatar", image);
        };

        reader.readAsDataURL(file);
    }

    function onSubmit(data:StudentFormData){
        const student:Student= {
            ...data,
            status: data.status,
        };

        if(editingStudent){
            onUpdateStudent(student);
            toast.success("Changes updated successfully");
        }else{
            onAddStudent(student);
        }
        reset({
            id: "",
            name: "",
            grade: "",

            dob: "",
            gender: "",
            contact: "",
            email: "",
            address: "",
            enrollmentDate: "",
            status: "Active",
            avatar:""
        });
        onClose?.();
    }
    type FormFieldConfig = {
      name: keyof StudentFormData;
      label: string;
      type: "text" | "number" | "date" | "email" | "tel" | "radio" | "select";
      placeholder?: string;
      options?: {
        value: string;
        label: string;
      }[];
    };
    const personalFields :  FormFieldConfig[] = [
        {
          name: "name",
          label: "Student's Name",
          type: "text",
          placeholder: "Your name",
        },
                {
          name: "dob",
          label: "Date of Birth",
          type: "date",
        },
         {
            name: "gender",
            label: "Gender",
            type: "radio",
            options: [
                { value: "Male", label: "Male" },
                { value: "Female", label: "Female" },
            ],
        },
                {
            name: "address",
            label: "Address",
            type: "text",
            placeholder: "Your address",
        },
      ];     
const academicFields : FormFieldConfig[] = [
         {
          name: "id",
          label: "Student ID",
          type: "text",
        },
        {
          name: "grade",
          label: "Student Grade",
          type: "number",
        },
        {
            name: "enrollmentDate",
            label: "Enrollment Date",
            type: "date",
        },
        {
            name: "status",
            label: "Status",
            type: "select",
            options: [
                { value: "Active", label: "Active" },
                { value: "Inactive", label: "Inactive" },
            ],
        }
      ];
       
const contactFields :  FormFieldConfig[]  = [
       {
          name: "contact",
          label: "Contact",
          type: "tel",
          placeholder: "98********",
        },
        {
          name: "email",
          label: "Email",
          type: "email",
          placeholder: "example@gmail.com",
        },


    ];
    function renderFields(fields: FormFieldConfig[]) {
      return fields.map((field) => (
        <FormField
          key={field.name}
          label={field.label}
          htmlFor={field.name}
          error={errors[field.name as keyof typeof errors]?.message}
        >
          {field.type === "radio" ? (
            <div className="flex flex-wrap gap-4">
              {field.options?.map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-2 text-sm font-medium text-slate-700"
                >
                  <input
                    type="radio"
                    value={option.value}
                    {...register("gender")}
                  />
                  {option.label}
                </label>
              ))}
            </div>
          ) : field.type === "select" ? (
            <select
              id={field.name}
              {...register(field.name as keyof StudentFormData)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            >
              {field.options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={field.name}
              type={field.type}
              {...register(field.name as keyof StudentFormData)}
              placeholder={field.placeholder}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          )}
        </FormField>
      ));
    }
    return(
        <div className="flex items-center justify-center">
            <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">{editingStudent ? "Edit Student" : "Add Student"}</h2>
                        <p className="text-sm text-slate-500">Fill in the student details below.</p>
                    </div>
                    {onClose && (
                        <button type="button" onClick={onClose} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600 hover:bg-slate-200">
                            ✕
                        </button>
                    )}
                </div>
                <div className="mb-8 flex flex-col items-center">
                  <div
                      onClick={() => fileInputRef.current?.click()}
                      className="group relative h-32 w-32 cursor-pointer overflow-hidden rounded-full border-4 border-dashed border-slate-300 bg-slate-100 transition hover:border-blue-500"
                  >
                      <img
                          src={preview || "/student1.webp"}
                          alt="Student's Photo"
                          className="h-full w-full object-cover"
                      />

                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition duration-300 group-hover:opacity-100">
                          <span className="text-sm font-semibold text-white">
                              Change Photo
                          </span>
                      </div>
                  </div>

                  <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-4 rounded-xl bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-700"
                  >
                      Upload Photo
                  </button>

                  <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                  />
                </div>
                <form action="" id="student-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                    <section>
                      <h3 className="mb-4 border-b border-slate-200 pb-2 text-lg font-semibold text-slate-800">
                         Personal Information
                      </h3>

                      <div className="grid gap-4 ">
                        {renderFields(personalFields)}
                      </div>
                    </section>

                    <section>
                      <h3 className="mb-4 border-b border-slate-200 pb-2 text-lg font-semibold text-slate-800">
                         Academic Information
                      </h3>

                      <div className="grid gap-4">
                        {renderFields(academicFields)}
                      </div>
                    </section>

                    <section>
                      <h3 className="mb-4 border-b border-slate-200 pb-2 text-lg font-semibold text-slate-800">
                         Contact Information
                      </h3>

                      <div className="grid gap-4 ">
                        {renderFields(contactFields)}
                      </div>
                    </section>
                </form>
                <div className="mt-8 flex flex-wrap justify-end gap-3">
                    <Button variant="secondary" onClick={() => reset({
                        id: "",
                        name: "", 
                        grade: "", 
                        dob: "", 
                        gender: "", 
                        contact: "", 
                        email: "", 
                        address: "",
                        enrollmentDate: "",
                        status: "Active",
                        avatar:"",
                    })}>
                        Reset
                    </Button>

                    <Button type="submit" form="student-form">
                      {editingStudent ? "Save Changes" : "Add Student"}
                    </Button>
                </div>
            </div>
        </div>
    )
}
export default StudentForm;