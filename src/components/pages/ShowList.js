import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchCourses, deleteCourse } from '../services/CRUDMode';
import { Table } from 'react-bootstrap';

const ShowList = () => {
    const [courses, setCourses] = useState([]);

    const loadData = async () => {
        try {
            const data = await fetchCourses();
            setCourses(data);
        } catch (error) {
            alert("데이터 로딩 실패");
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleDelete = async (id) => {
        if(window.confirm("정말 삭제하시겠습니까?")) {
            try {
                await deleteCourse(id);
                loadData();
            } catch {
                alert("삭제 실패");
            }
        }
    };

    return (
        <div>
            <h1 className="text-center mb-4">수강 과목 관리</h1>
            <div className="d-flex justify-content-end mb-3">
                <Link to="/create" className="btn btn-primary">+ 새 과목 추가</Link>
            </div>

            <Table striped bordered hover className="text-center align-middle">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>과목명</th>
                        <th>교수명</th>
                        <th>관리</th>
                    </tr>
                </thead>
                <tbody>
                    {courses.map(course => (
                        <tr key={course.id}>
                            <td>{course.id}</td>
                            <td>
                                <Link to={`/detail/${course.id}`} className="text-decoration-none text-dark">
                                    {course.subject}
                                </Link>
                            </td>
                            <td>{course.professor}</td>
                            <td>
                                <Link 
                                    to={`/update/${course.id}`} 
                                    className="btn btn-warning btn-sm me-2"
                                >
                                    수정
                                </Link>
                                <button 
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDelete(course.id)}
                                >
                                    삭제
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
};

export default ShowList;