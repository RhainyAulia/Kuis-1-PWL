const Peminjaman = require("../models/Peminjaman");
const Buku = require("../models/Buku");

exports.getAllPeminjaman = async (req, res) => {
    const data = await Peminjaman.find().populate("id_buku");

    res.json(data);
};

exports.getPeminjamanById = async (req, res) => {
    const data = await Peminjaman.findById(req.params.id).populate("id_buku");

    res.json(data);
};

exports.createPeminjaman = async (req, res) => {
    const buku = await Buku.findById(req.body.id_buku);

    if (!buku) {
        return res.json({
            message: "Buku tidak ditemukan",
        });
    }

    if (buku.stok <= 0) {
        return res.json({
            message: "Stok buku habis",
        });
    }

    buku.stok -= 1;
    await buku.save();

    const data = await Peminjaman.create(req.body);

    res.json(data);
};

exports.updatePeminjaman = async (req, res) => {
    const peminjaman = await Peminjaman.findById(req.params.id);

    if (!peminjaman) {
        return res.json({
            message: "Data peminjaman tidak ditemukan",
        });
    }

    if (
        req.body.is_return === true &&
        peminjaman.is_return === false
    ) {
        const buku = await Buku.findById(peminjaman.id_buku);

        buku.stok += 1;
        await buku.save();
    }

    const data = await Peminjaman.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(data);
};

exports.deletePeminjaman = async (req, res) => {
    await Peminjaman.findByIdAndDelete(req.params.id);

    res.json({
        message: "Data peminjaman berhasil dihapus",
    });
};