import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Form, Button } from 'react-bootstrap';
import { fetchOneCourse } from '../services/CRUDMode'; 

const Detail = () => {
    const { id } = useParams(); 
    const navigate = useNavigate();

    const [course, setCourse] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await fetchOneCourse(id);
                setCourse(data);
            } catch (error) {
                alert("데이터를 불러올 수 없습니다.");
                navigate('/list');
            }
        };
        loadData();
    }, [id, navigate]);

    // 데이터가 없을 때 (안전장치)
    if (!course) return null;

    return (
        <Container className="mt-5">
            <h2 className="text-center mb-4">과목 상세 정보</h2>
            
            <div className="p-4 border rounded bg-light">
                <Form>
                    <Form.Group className="mb-3">
                        <Form.Label>ID</Form.Label>
                        <Form.Control type="text" value={course.id} readOnly />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>과목명</Form.Label>
                        <Form.Control type="text" value={course.subject} readOnly />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>교수명</Form.Label>
                        <Form.Control type="text" value={course.professor} readOnly />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>학점</Form.Label>
                        <Form.Control type="text" value={course.credits} readOnly />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>학기</Form.Label>
                        <Form.Control type="text" value={course.semester} readOnly />
                    </Form.Group>

                    <div className="d-flex justify-content-end gap-2 mt-4">
                        <Button variant="secondary" onClick={() => navigate('/list')}>
                            목록으로
                        </Button>
                        <Button variant="warning" onClick={() => navigate(`/update/${course.id}`)}>
                            수정하기
                        </Button>
                    </div>
                </Form>
            </div>
        </Container>
    );
};

export default Detail;