import { useActionState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { productApi } from "../api/axiosinstance";
import "./ProductWrite.css";

type WriteState = { success: boolean; error: string | null };

export default function ProductWrite() {
  const navigate = useNavigate();

  const [state, formAction, isPending] = useActionState<WriteState, FormData>(
    async (_prev, formData) => {
      try {
        const data = {
          name: formData.get("name") as string,
          price: Number(formData.get("price")),
          amount: Number(formData.get("amount")),
        };
        await productApi.insert(data);
        navigate("/");
        return { success: true, error: null };
      } catch (err) {
        console.error(err);
        return { success: false, error: "등록 중 오류 발생" };
      }
    },
    { success: false, error: null }
  );

  return (
    <div className="write-container">
      <h2 className="write-title">상품 등록</h2>

      <form action={formAction}>
        <div className="form-group">
          <label>상품명</label>
          <input
            name="name"
            className="form-control"
            required
            maxLength={20}
            placeholder="상품명을 입력하세요."
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label>가격</label>
          <input
            name="price"
            type="number"
            className="form-control"
            required
            min={0}
            placeholder="가격을 입력하세요."
            autoComplete="off"
          />
        </div>

        <div className="form-group">
          <label>수량</label>
          <input
            name="amount"
            type="number"
            className="form-control"
            required
            min={0}
            placeholder="수량을 입력하세요."
            autoComplete="off"
          />
        </div>

        {state.error && <p className="error-msg">{state.error}</p>}

        <div className="btn-area">
          <button type="submit" className="btn-write" disabled={isPending}>
            {isPending ? "등록 중..." : "등록하기"}
          </button>
          <Link to="/">
            <button type="button" className="btn-cancel">목록으로</button>
          </Link>
        </div>
      </form>
    </div>
  );
}
