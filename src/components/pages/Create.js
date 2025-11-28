import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Form, Button } from 'react-bootstrap';
import { addCourse } from '../services/CRUDMode';

const Create = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        subject: '',
        professor: '',
        credits: '',
        semester: ''
    });

    const subjectRef = useRef(null);
    const professorRef = useRef(null);
    const creditsRef = useRef(null);
    const semesterRef = useRef(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSave = async () => {
        if (!formData.subject) {
            alert("과목명을 입력하세요.");
            subjectRef.current.focus();
            return;
        }
        if (!formData.professor) {
            alert("교수명을 입력하세요.");
            professorRef.current.focus();
            return;
        }
        if (!formData.credits) {
            alert("학점을 입력하세요.");
            creditsRef.current.focus();
            return;
        }
        if (!formData.semester) {
            alert("학기를 입력하세요.");
            semesterRef.current.focus();
            return;
        }

        try {
            await addCourse(formData);
            alert("과목이 추가되었습니다.");
            navigate('/');
        } catch (error) {
            alert("추가에 실패했습니다.");
        }
    };

    return (
        <Container className="mt-5">
            <h2 className="text-center mb-4">새 과목 추가</h2>
            
            <div className="p-4 border rounded bg-light">
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>과목명</Form.Label>
                        <Form.Control 
                            type="text" 
                            name="subject" 
                            value={formData.subject} 
                            onChange={handleChange}
                            ref={subjectRef} 
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>교수명</Form.Label>
                        <Form.Control 
                            type="text" 
                            name="professor" 
                            value={formData.professor} 
                            onChange={handleChange}
                            ref={professorRef}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>학점</Form.Label>
                        <Form.Control 
                            type="number" 
                            name="credits" 
                            value={formData.credits} 
                            onChange={handleChange}
                            ref={creditsRef}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>학기</Form.Label>
                        <Form.Control 
                            type="text" 
                            name="semester" 
                            value={formData.semester} 
                            onChange={handleChange}
                            ref={semesterRef}
                            placeholder="예: 2025-2"
                        />
                    </Form.Group>

                    <div className="d-flex justify-content-end gap-2">
                        <Link to="/" className="btn btn-secondary">취소</Link>
                        <Button variant="primary" onClick={handleSave}>
                            저장
                        </Button>
                    </div>
                </Form>
            </div>
        </Container>
    );
};

export default Create;