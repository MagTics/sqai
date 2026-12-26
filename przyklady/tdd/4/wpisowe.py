def wpisowe(osoby, materialy):
    if type(osoby) is not int or osoby < 1:
        raise ValueError("Niepoprawna liczba osób")
    if materialy:
        return osoby * 30 + osoby * 10
    return osoby * 30
