import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // URL 파라미터(ID) 가져오기
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { fetchOneCourse, updateCourse } from '../services/CRUDMode.js';

const Update = () => {
    const { id } = useParams(); // URL의 :id 부분에서 실제 ID 값 가져오기
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        subject: '',
        professor: '',
        credits: '',
        semester: ''
    });

    const countRef = useRef(0);
    
    const [renderTrigger, setRenderTrigger] = useState(0);


    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await fetchOneCourse(id);
                setFormData(data);
            } catch (error) {
                alert("데이터를 불러올 수 없습니다.");
                navigate('/list');
            }
        };
        loadData();
    }, [id, navigate]);


    const handleChange = async (e) => {
        const { name, value } = e.target;
        
        const newFormData = { ...formData, [name]: value };
        setFormData(newFormData);

        countRef.current += 1;
        setRenderTrigger(Date.now()); // 화면에 횟수 업데이트를 위해 재렌더링

        //버튼 없이 onChange에서 바로 API 호출
        try {
            await updateCourse(id, newFormData);
            console.log(`자동 저장됨 (${countRef.current}회):`, name, value);
        } catch (error) {
            console.error("자동 저장 실패");
        }
    };

    return (
        <Container className="mt-5">
            <h2 className="text-center mb-4">수강 과목 수정 (실시간)</h2>
            
            {/* 수정 횟수 표시 */}
            <Alert variant="info" className="text-center">
                📝 현재까지 <strong>{countRef.current}</strong>번 수정되었습니다.
            </Alert>

            <div className="p-4 border rounded bg-light">
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>과목명</Form.Label>
                        <Form.Control 
                            type="text" 
                            name="subject" 
                            value={formData.subject} 
                            onChange={handleChange} 
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>교수명</Form.Label>
                        <Form.Control 
                            type="text" 
                            name="professor" 
                            value={formData.professor} 
                            onChange={handleChange} 
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>학점</Form.Label>
                        <Form.Control 
                            type="number" 
                            name="credits" 
                            value={formData.credits} 
                            onChange={handleChange} 
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>학기</Form.Label>
                        <Form.Control 
                            type="text" 
                            name="semester" 
                            value={formData.semester} 
                            onChange={handleChange} 
                        />
                    </Form.Group>

                    <div className="d-flex justify-content-end">
                        {/* 자동 저장이기에 저장 버튼 없음 */}
                        <Button variant="secondary" onClick={() => navigate('/list')}>
                            목록으로 돌아가기
                        </Button>
                    </div>
                </Form>
            </div>
        </Container>
    );
};

export default Update;