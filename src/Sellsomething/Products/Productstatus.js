import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom'; 
import Select from 'react-select';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { categories } from '../../../Constants/Universities';

const Productstatus = ({ setActiveComponent }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const productStore = useSelector((state) => state.createProduct.createProduct);
    const storedUserData = JSON.parse(localStorage.getItem('userData'));  
    const [category, setCategory] = useState(null);
    const [condition, setCondition] = useState(null);
    const [status, setStatus] = useState(null);

    useEffect(() => {
        if (productStore) {
            setCategory(productStore.category ? { value: productStore.category, label: productStore.category } : null);
            setCondition(productStore.condition ? { value: productStore.condition, label: productStore.condition } : null);
            setStatus(productStore.status ? { value: productStore.status, label: productStore.status } : null);
        }
    }, [productStore]);

    const validationSchema = Yup.object().shape({
        category: Yup.object().required('Category is required'),
        condition: Yup.object().required('Condition is required'),
        status: Yup.object().required('Status is required'),
    });

    const handleSubmit = async (values, { setSubmitting }) => {
        if (storedUserData && storedUserData.accessToken) {
            dispatch({ type: 'SEND_PRODUCT_CATEGORY', productCategory: values.category.value });
            dispatch({ type: 'SEND_PRODUCT_CONDITION', productCondition: values.condition.value });
            dispatch({ type: 'SEND_PRODUCT_STATUS', productStatus: values.status.value });

            setActiveComponent('Contactinformation');
        }
        setSubmitting(false);
    };

    const conditionOptions = [
        { value: 'new', label: 'New' },
        { value: 'refurbished', label: 'Refurbished' },
        { value: 'used', label: 'Used' },
    ];
    const personOptions = [
        { value: 'individual', label: 'Individual' },
        { value: 'store', label: 'Store' },
        { value: 'company', label: 'Company' },
    ];

    return (
        <div className=''>
            <strong className='text-bold my-[1.5rem] text-xl text-white'>Input Product Status</strong>
            <div className='text-[13px] text-[#40EF14] my-4'>
                <strong>Please Click<span className ='text-[#FEBD69]'> Next</span> when you fill the form to save your product details and proceed to the next page</strong>
            </div>
            <Formik
                initialValues={{
                    category: category,
                    condition: condition,
                    status: status,
                }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
                enableReinitialize
            >
                {({ setFieldValue, values, isSubmitting }) => (
                    <Form className='w[100%] m-4 text-white'>
                        <div className="w-[100%] flex flex-col gap-2 my-2 max-lg:flex-col max-lg:gap-4 ">
                            <div className='w-[100%] flex flex-col gap-2 my-2'>
                                <div className="input-group-prepend">
                                    <label className="mb-2" htmlFor="inputGroupSelect01"><strong>Category</strong></label>
                                </div>
                                <Select
                                    name='category'
                                    className="form-control p-2 m-2 max-lg:m-0 max-lg:p-0"
                                    value={values.category}
                                    onChange={(option) => setFieldValue('category', option)}
                                    options={categories.map((category) => ({
                                        value: category.title,
                                        label: category.title,
                                    }))}
                                    placeholder="Select product category..."
                                    isClearable
                                />
                                <ErrorMessage name="category" component="div" className="text-red-500" />
                            </div>

                            <div className='w-[100%] flex flex-col gap-2 my-2'>
                                <div className="input-group-prepend">
                                    <label className="mb-2" htmlFor="inputGroupSelect01"><strong>Condition</strong></label>
                                </div>
                                <Select
                                    name='condition'
                                    className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
                                    value={values.condition}
                                    onChange={(option) => setFieldValue('condition', option)}
                                    options={conditionOptions}
                                    placeholder='Product condition'
                                    isClearable
                                />
                                <ErrorMessage name="condition" component="div" className="text-red-500" />
                            </div>

                            <div className='w-[100%] flex flex-col gap-2 my-2'>
                                <div className="input-group-prepend">
                                    <label className="mb-2" htmlFor="inputGroupSelect01"><strong>Status</strong></label>
                                </div>
                                <Select
                                    name='status'
                                    className="form-control p-2 m-2 border max-lg:m-0 max-lg:p-0 border-gray-400"
                                    value={values.status}
                                    onChange={(option) => setFieldValue('status', option)}
                                    options={personOptions}
                                    placeholder='Seller status'
                                    isClearable
                                />
                                <ErrorMessage name="status" component="div" className="text-red-500" />
                            </div>
                        </div>
                        <button type="submit" className='py-2 px-4 border bg-[#FEBD69] rounded-lg ml-[100%] text-black' disabled={isSubmitting}>
                            <strong>Next</strong>
                        </button>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default Productstatus;
